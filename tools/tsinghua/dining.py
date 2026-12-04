"""Public above-ground floor counts. Dining-hall storey heights are estimates."""
STUDENTS='https://www.tsinghua.edu.cn/ysfwzx/info/1004/1007.htm'
STAFF='https://www.tsinghua.edu.cn/ysfwzx/info/1004/1008.htm'
SPECIAL='https://www.tsinghua.edu.cn/ysfwzx/info/1004/1009.htm'
QINGFEN_PLAN='https://wwj.beijing.gov.cn/bjww/362679/362680/482911/xxgkgzdt/1783597/index.html'
# (visible floor count, source). Below-grade catering space is excluded.
FLOORS={
    '紫荆园餐厅':(4,STUDENTS),'桃李园餐厅':(3,STUDENTS),
    '清芬园餐厅':(3,QINGFEN_PLAN),'观畴园餐厅（万人大食堂）':(3,STAFF),
    '芝兰园餐厅':(2,STAFF),'南园教工食堂':(2,STAFF),
    '荷园教工餐厅':(2,STAFF),'玉树园餐厅':(2,SPECIAL),
}

def estimates(name):
    floors,source=FLOORS[name]
    # Four metres per public dining storey plus a nominal parapet. Actual floor
    # heights vary; the school directory documents only the number of storeys.
    return floors*4.0+.7,'按校方地上楼层估算，层高及女儿墙待测',source
