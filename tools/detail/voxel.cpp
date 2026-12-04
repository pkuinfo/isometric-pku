// Convert an exterior triangle soup (world east/up/south, metres) into a
// 20 cm coloured surface volume and a fixed orthographic sprite.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <iostream>
#include <limits>
#include <vector>
#include <filesystem>
#include <unordered_map>
#include <webp/encode.h>
using namespace std;
using Vec = array<float,3>;
struct Triangle { Vec v[3]; uint8_t c[3], material; };
static_assert(sizeof(Triangle)==40);
#include "voxel_render.hpp"
int floor_mod(int n,int m){return (n%m+m)%m;}
int main(int argc,char** argv){
    if(argc!=5 && argc!=6){cerr<<"Usage: voxel triangle-file prefix atlas-rgb-256 scale-file\n";return 1;}
    const bool detailed=argc==6;
    float cell=detailed?stof(argv[5]):.2f;
    if(cell<.045f || cell>.21f) return 5;
    ifstream input(argv[1],ios::binary|ios::ate);
    if(!input)return 2;
    size_t count=input.tellg()/sizeof(Triangle); input.seekg(0);
    vector<Triangle> tris(count); input.read(reinterpret_cast<char*>(tris.data()),count*sizeof(Triangle));
    if(!count)return 3;
    vector<uint8_t> tex(256*256*3);
    ifstream texture(argv[3],ios::binary);if(!texture.read((char*)tex.data(),tex.size()))return 4;
    float xmin,smin,xmax,smax,maxHeight;
    ifstream config(argv[4]);if(!(config>>xmin>>smin>>xmax>>smax>>maxHeight))return 5;
    Vec lo={1e9f,1e9f,1e9f},hi={-1e9f,-1e9f,-1e9f};
    unordered_map<uint32_t,array<float,6>> signs;
    vector<uint8_t> signPixels;
    ifstream uv(string(argv[1])+".uv",ios::binary);
    if(uv){
        uint32_t index; array<float,6> coords;
        while(uv.read((char*)&index,4)){
            if(index>=count || !uv.read((char*)coords.data(),24))return 8;
            signs.emplace(index,coords);
        }
        ifstream atlas(filesystem::path(argv[1]).parent_path()/"signs.rgba",ios::binary);
        signPixels.resize(2048*2112*4);
        if(!atlas.read((char*)signPixels.data(),signPixels.size()))return 8;
    }
    vector<size_t> keep;
    for(size_t index=0;index<count;index++){
        auto &t=tris[index];
        bool local=true;
        for(auto v:t.v)if(v[0]<xmin||v[0]>xmax||v[2]<smin||v[2]>smax||v[1]<-3||v[1]>maxHeight)local=false;
        if(!local)continue;
        keep.push_back(index);
        for(auto v:t.v)for(int k=0;k<3;k++){lo[k]=min(lo[k],v[k]);hi[k]=max(hi[k],v[k]);}
    }
    if(keep.empty())return 6;
    int o[3],d[3];size_t volume=1;
    for(int k=0;k<3;k++){o[k]=floor(lo[k]/cell)-1;d[k]=ceil(hi[k]/cell)-o[k]+2;volume*=d[k];}
    if(volume>180000000){cerr<<"Oversized building volume "<<volume<<"\n";return 7;}
    vector<uint16_t> vox(volume);
    auto index=[&](int x,int y,int z){return (size_t(z)*d[0]+x)*d[1]+y;};
    for(auto faceIndex:keep){
        auto &t=tris[faceIndex];
        const auto label=signs.find(faceIndex);
        if(t.material==8 || t.material==54){
            if(label==signs.end()){cerr<<"Missing sign UV for face "<<faceIndex<<"\n";return 8;}
            if(label->second[0]<0)continue;
        }
        Vec a=t.v[0],u,v,n;
        for(int k=0;k<3;k++){u[k]=t.v[1][k]-a[k];v[k]=t.v[2][k]-a[k];}
        for(int k=0;k<3;k++){int j=(k+1)%3,l=(k+2)%3;n[k]=u[j]*v[l]-u[l]*v[j];}
        int drop=0;for(int k=1;k<3;k++)if(abs(n[k])>abs(n[drop]))drop=k;
        int i=(drop+1)%3,j=(drop+2)%3;
        int swatch=2;
        int mat=t.material;
        if(mat>=200 && mat<=215)swatch=mat-200;
        else if(t.c[0]>t.c[1]*1.27)swatch=0;
        else if(mat==28||mat==29)swatch=12;
        else if(drop==1)swatch=(t.c[0]+t.c[1]+t.c[2]<320)?4:6;
        else if(t.c[0]+t.c[1]+t.c[2]<340)swatch=1;
        else if(mat==24)swatch=3;
        if(detailed){
            if(mat>=200 && mat<=215)swatch=mat-200;
            else if(mat==18)swatch=t.c[0]>1.18f*t.c[1]?1:0;
            else if(mat==19||mat==25)swatch=t.c[1]>1.18f*t.c[0]?5:(t.c[0]>1.26f*t.c[1]?6:4);
            else if(mat==20)swatch=t.c[2]>t.c[0]*1.1f&&t.c[1]>t.c[0]*1.2f?8:(t.c[0]>1.5f*t.c[1]?9:10);
            else if(mat==5||mat==28||mat==44)swatch=12;
            else if(mat==9||mat==29||mat==32||mat==37||mat==43)swatch=15;
            else if(mat==24)swatch=13;
            else swatch=drop==1?11:2;
        }
        static const float repeatM[16]={1.32f,1.32f,2.4f,1.8f,1.05f,1.05f,1.05f,2.8f,1.55f,1.8f,1.8f,1.45f,4.2f,2.2f,2.0f,1.8f};
        auto put=[&](Vec p){
            int w[3];for(int k=0;k<3;k++)w[k]=int(floor(p[k]/cell));
            int tx=floor_mod(drop==0?w[2]:w[0],11)*64/11;
            int ty=floor_mod(drop==1?w[2]:-w[1],11)*64/11;
            int pos=3*(256*((swatch/4)*64+ty)+(swatch%4)*64+tx);
            float grain=(tex[pos]*.25f+tex[pos+1]*.55f+tex[pos+2]*.2f-120)*.12f;
            int r=clamp(int(t.c[0]+grain),0,255),g=clamp(int(t.c[1]+grain),0,255),b=clamp(int(t.c[2]+grain),0,255);
            if(detailed){
                float U=drop==0?p[2]:p[0],V=drop==1?p[2]:-p[1];
                if(drop==1 && (swatch==4||swatch==5||swatch==6) && abs(n[0])>abs(n[2]))swap(U,V);
                float repeat=repeatM[swatch];
                int X=floor_mod(int(floor(U*64/repeat)),64);
                int Y=floor_mod(int(floor(V*64/repeat)),64);
                int offset=3*(256*((swatch/4)*64+Y)+(swatch%4)*64+X);
                float strength=swatch==12?.45f:(swatch==8?.70f:.63f);
                auto tint=[&](int channel){
                    return clamp(int(t.c[channel]+(int(tex[offset+channel])-128)*strength),0,255);
                };
                r=tint(0);g=tint(1);b=tint(2);
            }
            if(label!=signs.end()){
                if(abs(n[drop])<1e-9)return;
                float xi=p[i]-a[i],yj=p[j]-a[j];
                float f=(xi*v[j]-yj*v[i])/n[drop],g2=(u[i]*yj-u[j]*xi)/n[drop];
                const auto &uv=label->second;
                int x=clamp(int(uv[0]+f*(uv[2]-uv[0])+g2*(uv[4]-uv[0])),0,2047);
                int y=clamp(int(uv[1]+f*(uv[3]-uv[1])+g2*(uv[5]-uv[1])),0,2111);
                const uint8_t *rgba=&signPixels[4*(2048*y+x)];
                if(rgba[3]<97)return;
                r=rgba[0];g=rgba[1];b=rgba[2];
            }
            auto color=uint16_t((r/8)<<11 | (g/4)<<5 | b/8);
            vox[index(w[0]-o[0],w[1]-o[1],w[2]-o[2])]=max<uint16_t>(color,1);
        };
        // Thin bars, eaves and mullions get edge coverage even below one voxel wide.
        for(int e=0;e<3;e++){
            auto p=t.v[e],q=t.v[(e+1)%3];float longest=0;
            for(int k=0;k<3;k++)longest=max(longest,abs(q[k]-p[k]));
            int steps=max(1,int(ceil(longest/cell)));
            for(int s=0;s<=steps;s++){float f=float(s)/steps;Vec point;for(int k=0;k<3;k++)point[k]=p[k]+f*(q[k]-p[k]);put(point);}
        }
        if(abs(n[drop])<1e-7)continue;
        int x0=floor(min({a[i],t.v[1][i],t.v[2][i]})/cell),x1=ceil(max({a[i],t.v[1][i],t.v[2][i]})/cell);
        int y0=floor(min({a[j],t.v[1][j],t.v[2][j]})/cell),y1=ceil(max({a[j],t.v[1][j],t.v[2][j]})/cell);
        for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
            float xi=(x+.5f)*cell-a[i],yj=(y+.5f)*cell-a[j];
            float s=(xi*v[j]-yj*v[i])/n[drop],b=(u[i]*yj-u[j]*xi)/n[drop];
            if(s<0||b<0||s+b>1)continue;
            Vec p;for(int k=0;k<3;k++)p[k]=a[k]+s*u[k]+b*v[k];put(p);
        }
    }
    string prefix=argv[2];
    ofstream dst(prefix+".vxl",ios::binary);dst.write("YVX1",4);dst.write((char*)o,12);dst.write((char*)d,12);dst.write((char*)&cell,4);
    // A run is a start cell, run length, RGB565. Scan upward, then east, then south.
    unsigned occupied=0;
    for(uint32_t a=0;a<volume;){
        if(!vox[a]){a++;continue;}
        uint16_t c=vox[a],len=1;
        while(a+len<volume&&vox[a+len]==c&&len<65535)len++;
        dst.write((char*)&a,4);dst.write((char*)&len,2);dst.write((char*)&c,2);a+=len;occupied+=len;
    }
    int lx=INT32_MAX,ly=INT32_MAX,rx=INT32_MIN,ry=INT32_MIN;
    for(int k=0;k<8;k++){
        auto q=project((o[0]+((k&1)?d[0]:0))*cell,(o[1]+((k&2)?d[1]:0))*cell,(o[2]+((k&4)?d[2]:0))*cell);
        lx=min(lx,int(floor(q.x))-2);ly=min(ly,int(floor(q.y))-2);rx=max(rx,int(ceil(q.x))+2);ry=max(ry,int(ceil(q.y))+2);
    }
    Canvas out(lx,ly,rx,ry);
    for(int sum=0;sum<d[0]+d[2]-1;sum++){
        for(int x=max(0,sum-d[2]+1);x<min(d[0],sum+1);x++){
            int z=sum-x;
            for(int y=0;y<d[1];y++){
                size_t k=index(x,y,z);uint16_t color=vox[k];if(!color)continue;
                bool east=!vox[k+d[1]],south=!vox[k+size_t(d[0])*d[1]],top=!vox[k+1];
                if(!(east||south||top))continue;
                Pixel a=project((x+o[0])*cell,(y+o[1])*cell,(z+o[2])*cell);
                float w=cell*ax,h=cell*ay,vh=cell*az;
                Pixel e{a.x+w,a.y+h},s{a.x-w,a.y+h},f{a.x,a.y+2*h};
                auto up=[&](Pixel p){return Pixel{p.x,p.y-vh};};
                // Sample exposed air beside the wall to darken reveals below real overhangs.
                auto occlusion=[&](size_t outer){
                    if(!detailed || y+4>=d[1] || outer+4>=volume)return 1.f;
                    return vox[outer+1]?.78f:(vox[outer+3]?.89f:1.f);
                };
                if(east)out.face({e,f,up(f),up(e)},shade(color,.79f*occlusion(k+d[1])));
                if(south)out.face({f,s,up(s),up(f)},shade(color,1.01f*occlusion(k+size_t(d[0])*d[1])));
                if(top)out.face({up(a),up(e),up(f),up(s)},shade(color,1.10f));
            }
        }
    }
    // Transparent bounding box corners can dominate the decode cost on long wings.
    int l=out.w,t=out.h,r=-1,b=-1;
    for(int y=0;y<out.h;y++)for(int x=0;x<out.w;x++)if(out.data[size_t(y)*out.w+x]){l=min(l,x);r=max(r,x);t=min(t,y);b=max(b,y);}
    if(r<l)return 8;
    uint8_t *encoded=nullptr;
    size_t length=WebPEncodeRGBA((uint8_t*)&out.data[size_t(t)*out.w+l],r-l+1,b-t+1,out.w*4,86,&encoded);
    if(!length)return 9;
    ofstream img(prefix+".webp",ios::binary);img.write((char*)encoded,length);WebPFree(encoded);
    cout<<lx+l<<' '<<ly+t<<' '<<r-l+1<<' '<<b-t+1<<' '<<occupied<<'\n';
}
