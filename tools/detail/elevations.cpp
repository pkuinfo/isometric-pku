// Render four low-angle sides of an existing coloured YVX1 exterior shell.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <fstream>
#include <iostream>
#include <limits>
#include <string>
#include <vector>
#include <webp/encode.h>
#include <zlib.h>
using namespace std;
#include "voxel_render.hpp"

int main(int argc,char** argv){
    if(argc!=3)return 1;
    gzFile file=gzopen(argv[1],"rb");
    char magic[4];int origin[3],dim[3];float cell;
    if(!file||gzread(file,magic,4)!=4||memcmp(magic,"YVX1",4)||gzread(file,origin,12)!=12||
       gzread(file,dim,12)!=12||gzread(file,&cell,4)!=4)return 2;
    const size_t volume=size_t(dim[0])*dim[1]*dim[2];
    if(volume>180000000 || cell<=0)return 3;
    vector<uint16_t> vox(volume);
    array<uint16_t,4> rec;
    int got;
    while((got=gzread(file,rec.data(),8))==8){
        uint32_t offset;memcpy(&offset,rec.data(),4);
        if(size_t(offset)+rec[2]>volume)return 4;
        fill_n(vox.begin()+offset,rec[2],rec[3]);
    }
    if(got!=0||gzclose(file)!=Z_OK)return 5;
    auto sample=[&](int x,int y,int z){
        return vox[(size_t(z)*dim[0]+x)*dim[1]+y];
    };
    // Twelve degrees off the facade normal, twelve degrees above the horizontal.
    // Eaves and inscriptions remain visible at the browsing camera's native scale.
    const float sn=.20791169f,cs=.97814760f;
    const float span = *max_element(dim, dim+3) * cell;
    const float density = span < 15 ? 60.f : (span < 35 ? 36.f : ppm);
    const float ex=density*cs, sx=-density*sn, ey=density*sn*sn, sy=density*sn*cs, uy=density*cs;
    for(int turn=0;turn<4;turn++){
        const bool swapXZ=turn%2;
        int w=dim[swapXZ?2:0],d=dim[swapXZ?0:2],h=dim[1];
        // Camera-space cells within their padded local bounding box. Each rotation
        // maps back to the same occupied world cell without resampling the volume.
        auto value=[&](int a,int y,int b)->uint16_t{
            if(turn==0)return sample(a,y,b);
            if(turn==1)return sample(b,y,dim[2]-1-a);
            if(turn==2)return sample(dim[0]-1-a,y,dim[2]-1-b);
            return sample(dim[0]-1-b,y,a);
        };
        int left=floor(d*cell*sx)-2,top=floor(-h*cell*uy)-2;
        Canvas out(left,top,ceil(w*cell*ex)+2,ceil((w*ey+d*sy)*cell)+2);
        for(int sum=2;sum<w+d-3;sum++)for(int a=max(1,sum-d+2);a<=min(w-2,sum-1);a++){
            int b=sum-a;
            for(int y=1;y<h-1;y++){
                const uint16_t col=value(a,y,b);if(!col)continue;
                bool east=!value(a+1,y,b),south=!value(a,y,b+1),upper=!value(a,y+1,b);
                if(!(east||south||upper))continue;
                Pixel p{(a*ex+b*sx)*cell,(a*ey+b*sy-y*uy)*cell};
                float up=cell*uy;
                Pixel q{p.x+ex*cell,p.y+ey*cell},r{p.x+sx*cell,p.y+sy*cell},f{q.x+sx*cell,q.y+sy*cell};
                auto lift=[&](Pixel v){return Pixel{v.x,v.y-up};};
                if(east)out.face({q,f,lift(f),lift(q)},shade(col,value(a+1,y+1,b)?.64f:.79f));
                if(south)out.face({f,r,lift(r),lift(f)},shade(col,value(a,y+1,b+1)?.84f:1.01f));
                if(upper)out.face({lift(p),lift(q),lift(f),lift(r)},shade(col,1.10f));
            }
        }
        int l=out.w,t=out.h,r=-1,b=-1;
        for(int y=0;y<out.h;y++)for(int x=0;x<out.w;x++)if(out.data[size_t(y)*out.w+x]){
            l=min(l,x);r=max(r,x);t=min(t,y);b=max(b,y);
        }
        if(r<l)return 6;
        uint8_t* raw=nullptr;
        size_t n=WebPEncodeRGBA(reinterpret_cast<uint8_t*>(&out.data[size_t(t)*out.w+l]),r-l+1,b-t+1,out.w*4,88,&raw);
        if(!n)return 7;
        ofstream output(string(argv[2])+"-"+to_string(turn)+".webp",ios::binary);
        output.write(reinterpret_cast<char*>(raw),n);WebPFree(raw);
        if(!output)return 8;
    }
}
