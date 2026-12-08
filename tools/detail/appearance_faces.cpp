// Orthographic albedo, outward depth and glazing coverage from published near meshes; the
// unquantised outward depth (0-1 across the box, -2 where empty) goes to `heights` for the sky term.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstring>
#include <vector>

// Side s is a dims[2s] × dims[2s+1] image (u across, v up the axis pair below); the five images
// follow each other in `pixels`, six bytes per texel.
extern "C" void project_faces(const uint8_t *bytes, int count, const float *lo,
                              const float *hi, const int *dims, uint8_t *pixels,
                              float *heights) {
    const int axis[][3]={{2,1,0},{2,1,0},{0,2,1},{0,1,2},{0,1,2}};
    // Leave a two-texel gutter in the final atlas for bilinear sampling.
    const int pad=4;
    int start[6]={0};
    for(int side=0;side<5;side++)start[side+1]=start[side]+dims[2*side]*dims[2*side+1];
    std::vector<float> depth(start[5],-2.f);
    for(int i=0;i<count;i++){
        const uint8_t *face=bytes+i*22;
        float xyz[3][3];
        for(int k=0;k<3;k++)for(int j=0;j<3;j++){
            int16_t raw;std::memcpy(&raw,face+2*(3*k+j),2);
            xyz[k][j]=(raw/64.f-lo[j])/std::max(.01f,hi[j]-lo[j]);
        }
        for(int side=0;side<5;side++){
            const int width=dims[2*side],height=dims[2*side+1];
            float u[3],v[3],d[3];
            for(int k=0;k<3;k++){
                u[k]=pad+xyz[k][axis[side][0]]*(width-2*pad);
                v[k]=pad+xyz[k][axis[side][1]]*(height-2*pad);
                d[k]=xyz[k][axis[side][2]];
                if(side==1||side==4)d[k]=1.f-d[k];
            }
            float a=u[1]-u[0], b=u[2]-u[0], c=v[1]-v[0], e=v[2]-v[0], det=a*e-b*c;
            if(std::abs(det)<1e-7f)continue;
            int x0=std::max(0,(int)std::floor(std::min({u[0],u[1],u[2]})));
            int y0=std::max(0,(int)std::floor(std::min({v[0],v[1],v[2]})));
            int x1=std::min(width,(int)std::ceil(std::max({u[0],u[1],u[2]})));
            int y1=std::min(height,(int)std::ceil(std::max({v[0],v[1],v[2]})));
            for(int y=y0;y<y1;y++)for(int x=x0;x<x1;x++){
                float dx=x+.5f-u[0],dy=y+.5f-v[0];
                float l=(dx*e-b*dy)/det,r=(a*dy-dx*c)/det;
                if(l<0||r<0||l+r>1)continue;
                float z=d[0]+l*(d[1]-d[0])+r*(d[2]-d[0]);
                int q=start[side]+y*width+x;
                if(z<depth[q])continue;
                depth[q]=z;
                uint8_t *p=pixels+q*6;
                std::memcpy(p,face+18,3);
                p[3]=std::clamp((int)std::round(z*255),0,255);
                p[4]=face[21]==12?255:0;p[5]=255;
            }
        }
    }
    std::memcpy(heights,depth.data(),depth.size()*sizeof(float));
}
