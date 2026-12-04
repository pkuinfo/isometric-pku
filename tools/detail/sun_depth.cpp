// Rasterize the full building meshes into a fixed orthographic light view, in metres.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <vector>
int main() {
    int w,h; float west,north,step,lx,lz;
    if(scanf("%d %d %f %f %f %f %f",&w,&h,&west,&north,&step,&lx,&lz)!=7 || getchar()!='\n') return 1;
    std::vector<uint16_t> depth(static_cast<size_t>(w)*h);
    uint32_t count; std::array<float,3> origin; std::array<unsigned char,22> buf;
    while(fread(&count,4,1,stdin)==1) {
        if(fread(origin.data(),4,3,stdin)!=3)return 2;
        for(uint32_t k=0;k<count;k++) {
            if(fread(buf.data(),1,22,stdin)!=22)return 2;
            float x[3],y[3],z[3];
            for(int i=0;i<3;i++) {
                auto value=[&](int axis){int pos=i*6+axis*2;return int16_t(uint16_t(buf[pos])|(uint16_t(buf[pos+1])<<8))/64.f+origin[axis];};
                y[i]=value(1);x[i]=(value(0)-lx*y[i]-west)/step-.5f;z[i]=(value(2)-lz*y[i]-north)/step-.5f;
            }
            float ax=x[1]-x[0],az=z[1]-z[0],bx=x[2]-x[0],bz=z[2]-z[0],det=ax*bz-az*bx;
            if(std::abs(det)<.00001f)continue;
            int x0=std::max(0,(int)std::ceil(std::min({x[0],x[1],x[2]}))),x1=std::min(w-1,(int)std::floor(std::max({x[0],x[1],x[2]})));
            int z0=std::max(0,(int)std::ceil(std::min({z[0],z[1],z[2]}))),z1=std::min(h-1,(int)std::floor(std::max({z[0],z[1],z[2]})));
            for(int j=z0;j<=z1;j++)for(int i=x0;i<=x1;i++){
                float u=((i-x[0])*bz-(j-z[0])*bx)/det,v=(ax*(j-z[0])-az*(i-x[0]))/det;
                if(u<0 || v<0 || u+v>1)continue;
                float height=y[0]+u*(y[1]-y[0])+v*(y[2]-y[0]);
                auto &d=depth[size_t(j)*w+i];d=std::max(d,(uint16_t)std::clamp(std::lround((height+25)*100),1L,65535L));
            }
        }
    }
    return fwrite(depth.data(),2,depth.size(),stdout)==depth.size()?0:3;
}
