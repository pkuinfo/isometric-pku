// Rasterize published triangle heights in plan, retaining courtyards and roof steps.
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <limits>
#pragma pack(push, 1)
struct Face { int16_t xyz[3][3]; uint8_t material[4]; };
#pragma pack(pop)
extern "C" void roof_grid(const Face* faces, int count, const double* origin,
                          double west, double north, double step, int width, int depth, float* grid) {
    std::fill(grid, grid + width*depth, -std::numeric_limits<float>::infinity());
    for (int k=0; k<count; ++k) {
        double x[3], z[3], y[3];
        for (int i=0; i<3; ++i) {
            x[i]=((faces[k].xyz[i][0]/64.0 + origin[0])-west)/step-.5;
            z[i]=((faces[k].xyz[i][2]/64.0 + origin[2])-north)/step-.5;
            y[i]=faces[k].xyz[i][1]/64.0 + origin[1];
        }
        double ax=x[1]-x[0], az=z[1]-z[0], bx=x[2]-x[0], bz=z[2]-z[0];
        double det=ax*bz-az*bx;
        if (std::abs(det)<1e-10) continue;
        int left=std::max(0,int(std::ceil(*std::min_element(x,x+3))));
        int right=std::min(width-1,int(std::floor(*std::max_element(x,x+3))));
        int top=std::max(0,int(std::ceil(*std::min_element(z,z+3))));
        int bottom=std::min(depth-1,int(std::floor(*std::max_element(z,z+3))));
        for(int j=top;j<=bottom;++j) for(int i=left;i<=right;++i) {
            double u=((i-x[0])*bz-(j-z[0])*bx)/det, v=(ax*(j-z[0])-az*(i-x[0]))/det;
            if(u>=0 && v>=0 && u+v<=1) {
                auto& h=grid[j*width+i]; h=std::max(h,float(y[0]+u*(y[1]-y[0])+v*(y[2]-y[0])));
            }
        }
    }
}
