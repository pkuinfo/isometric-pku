#pragma once
// Fixed projection, scan conversion and RGB565 shading shared by the map and elevations.
constexpr float ppm=24.f, ax=.70710678f*ppm, ay=.35355339f*ppm, az=.8660254f*ppm;
struct Pixel {float x,y;};
Pixel project(float x,float y,float z){return {(x-z)*ax,(x+z)*ay-y*az};}
struct Canvas {
    int w,h,ox,oy; vector<uint32_t> data;
    Canvas(int x,int y,int right,int bottom):w(right-x+1),h(bottom-y+1),ox(x),oy(y),data(size_t(w)*h){}
    void face(const array<Pixel,4>& p,uint32_t col){
        float lo=p[0].y,hi=lo;
        for(auto q:p){lo=min(lo,q.y);hi=max(hi,q.y);}
        for(int row=max(oy,int(ceil(lo-.5f)));row<min(oy+h,int(ceil(hi-.5f)));row++){
            float y=row+.5f,left=1e9f,right=-1e9f;
            for(int i=0;i<4;i++){
                auto a=p[i],b=p[(i+1)%4];
                if((a.y>y)==(b.y>y))continue;
                float x=a.x+(y-a.y)*(b.x-a.x)/(b.y-a.y);
                left=min(x,left);right=max(x,right);
            }
            int start=max(ox,int(ceil(left-.5f))),end=min(ox+w,int(ceil(right-.5f)));
            if(start<end)fill_n(data.begin()+size_t(row-oy)*w+start-ox,end-start,col);
        }
    }
};
uint32_t rgba(int r,int g,int b){return 0xff000000u|(uint32_t(clamp(b,0,255))<<16)|(uint32_t(clamp(g,0,255))<<8)|clamp(r,0,255);}
uint32_t shade(uint16_t c,float scale){
    return rgba(round(((c>>11)&31)*255.f/31*scale),round(((c>>5)&63)*255.f/63*scale),round((c&31)*255.f/31*scale));
}
