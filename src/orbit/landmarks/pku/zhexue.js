// 哲学楼: the 1950s twin of 一教 south of the library (research/pku-daily-photos.md §2: same design;
// pku-landmarks.md: 2–3 storeys, grey brick, red casements, grey tile roof, central entrance with a
// small tiled canopy on two red columns). The voxel model (way/272362583) gives the same 65 × 22 m
// main block and eave as 一教, a 17.0 m ridge and a narrow entrance on the NORTH side, facing the
// library; centre and skew are measured on it (estimates within ≈ 0.5 m). The west annex and the
// link corridor stay voxels (index.js clips only the main block).
import {hall} from './yijiao.js';

export default hall({id:'pku-zhexue',cx:44.2,cz:262.6,skew:.03,ridge:17.0,front:'north',porch:'canopy'});
