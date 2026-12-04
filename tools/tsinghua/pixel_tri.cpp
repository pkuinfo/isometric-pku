#include <algorithm>
#include <cmath>
#include <cstdint>

// Screen-space x, y and world height per vertex. At a fixed isometric screen
// position the point with the highest world y is closest to the camera.
extern "C" void faces(const float* pos,const uint8_t* rgb,int count,int left,int top,int size,float* depth,uint8_t* rgba){
    for(int k=0;k<count;k++){
        const float* p=pos+9*k;
        float ax=p[0]-left,ay=p[1]-top,bx=p[3]-left,by=p[4]-top,cx=p[6]-left,cy=p[7]-top;
        int x0=std::max(0,int(std::floor(std::min({ax,bx,cx})))),x1=std::min(size-1,int(std::ceil(std::max({ax,bx,cx}))));
        int y0=std::max(0,int(std::floor(std::min({ay,by,cy})))),y1=std::min(size-1,int(std::ceil(std::max({ay,by,cy}))));
        float det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
        if(std::abs(det)<1e-5f)continue;
        for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){
            float u=((x+.5f-ax)*(cy-ay)-(y+.5f-ay)*(cx-ax))/det;
            float v=((bx-ax)*(y+.5f-ay)-(by-ay)*(x+.5f-ax))/det;
            if(u<0||v<0||u+v>1)continue;
            int idx=y*size+x;float h=p[2]+u*(p[5]-p[2])+v*(p[8]-p[2]);
            if(h<depth[idx]-.0001f)continue;
            depth[idx]=h;
            for(int s=0;s<3;s++)rgba[4*idx+s]=rgb[3*k+s];
            rgba[4*idx+3]=255;
        }
    }
}
