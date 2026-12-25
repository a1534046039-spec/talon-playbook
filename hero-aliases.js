/* 英雄联盟常见称呼：国服官方名/称号、玩家外号、英文名。供主搜索与视频筛选共用。 */
(() => {
  'use strict';
  const champions = [
    {id:"Aatrox", aliases:["暗裔剑魔", "亚托克斯", "Aatrox", "剑魔", "暗裔", "aatrox"], detect:["暗裔剑魔", "亚托克斯", "Aatrox", "剑魔", "暗裔", "aatrox"]},
    {id:"Ahri", aliases:["九尾妖狐", "阿狸", "Ahri", "狐狸", "九尾", "ahri"], detect:["九尾妖狐", "阿狸", "Ahri", "狐狸", "九尾", "ahri"]},
    {id:"Akali", aliases:["离群之刺", "阿卡丽", "Akali", "akali"], detect:["离群之刺", "阿卡丽", "Akali", "akali"]},
    {id:"Akshan", aliases:["影哨", "阿克尚", "Akshan", "akshan"], detect:["影哨", "阿克尚", "Akshan", "akshan"]},
    {id:"Alistar", aliases:["牛头酋长", "阿利斯塔", "Alistar", "牛头", "牛头人", "alistar"], detect:["牛头酋长", "阿利斯塔", "Alistar", "牛头", "牛头人", "alistar"]},
    {id:"Ambessa", aliases:["铁血狼母", "安蓓萨", "Ambessa", "狼母", "ambessa"], detect:["铁血狼母", "安蓓萨", "Ambessa", "狼母", "ambessa"]},
    {id:"Amumu", aliases:["殇之木乃伊", "阿木木", "Amumu", "木木", "木乃伊", "分头", "amumu"], detect:["殇之木乃伊", "阿木木", "Amumu", "木木", "木乃伊", "分头", "amumu"]},
    {id:"Anivia", aliases:["冰晶凤凰", "艾尼维亚", "Anivia", "冰鸟", "凤凰", "anivia"], detect:["冰晶凤凰", "艾尼维亚", "Anivia", "冰鸟", "凤凰", "anivia"]},
    {id:"Annie", aliases:["黑暗之女", "安妮", "Annie", "火女", "annie", "提伯斯"], detect:["黑暗之女", "安妮", "Annie", "火女", "annie", "提伯斯"]},
    {id:"Aphelios", aliases:["残月之肃", "厄斐琉斯", "Aphelios", "月男", "aphelios", "残月"], detect:["残月之肃", "厄斐琉斯", "Aphelios", "月男", "aphelios", "残月"]},
    {id:"Ashe", aliases:["寒冰射手", "艾希", "Ashe", "寒冰", "爱射", "ashe"], detect:["寒冰射手", "艾希", "Ashe", "寒冰", "爱射", "ashe"]},
    {id:"AurelionSol", aliases:["铸星龙王", "奥瑞利安·索尔", "Aurelion Sol", "AurelionSol", "龙王", "索尔", "奥瑞利安索尔", "aurelion sol", "aurelion"], detect:["铸星龙王", "奥瑞利安·索尔", "Aurelion Sol", "AurelionSol", "龙王", "索尔", "奥瑞利安索尔", "aurelion sol", "aurelion"]},
    {id:"Aurora", aliases:["双界灵兔", "阿萝拉", "Aurora", "兔子", "aurora"], detect:["双界灵兔", "阿萝拉", "Aurora", "aurora"]},
    {id:"Azir", aliases:["沙漠皇帝", "阿兹尔", "Azir", "沙皇", "azir", "黄鸡"], detect:["沙漠皇帝", "阿兹尔", "Azir", "沙皇", "azir", "黄鸡"]},
    {id:"Bard", aliases:["星界游神", "巴德", "Bard", "bard"], detect:["星界游神", "巴德", "Bard", "bard"]},
    {id:"Belveth", aliases:["虚空女皇", "卑尔维斯", "Bel'Veth", "Belveth", "BelVeth", "大卑", "大杯", "belveth", "bel'veth"], detect:["虚空女皇", "卑尔维斯", "Bel'Veth", "Belveth", "BelVeth", "大卑", "大杯", "belveth", "bel'veth"]},
    {id:"Blitzcrank", aliases:["蒸汽机器人", "布里茨", "Blitzcrank", "机器人", "blitzcrank", "blitz"], detect:["蒸汽机器人", "布里茨", "Blitzcrank", "机器人", "blitzcrank", "blitz"]},
    {id:"Brand", aliases:["复仇焰魂", "布兰德", "Brand", "火男", "brand"], detect:["复仇焰魂", "布兰德", "Brand", "火男", "brand"]},
    {id:"Braum", aliases:["弗雷尔卓德之心", "布隆", "Braum", "braum"], detect:["弗雷尔卓德之心", "布隆", "Braum", "braum"]},
    {id:"Briar", aliases:["狂厄蔷薇", "贝蕾亚", "Briar", "briar"], detect:["狂厄蔷薇", "贝蕾亚", "Briar", "briar"]},
    {id:"Caitlyn", aliases:["皮城女警", "凯特琳", "Caitlyn", "女警", "caitlyn"], detect:["皮城女警", "凯特琳", "Caitlyn", "女警", "caitlyn"]},
    {id:"Camille", aliases:["青钢影", "卡蜜尔", "Camille", "青钢", "青刚影", "camille"], detect:["青钢影", "卡蜜尔", "Camille", "青钢", "青刚影", "camille"]},
    {id:"Cassiopeia", aliases:["魔蛇之拥", "卡西奥佩娅", "Cassiopeia", "蛇女", "卡西", "cassiopeia"], detect:["魔蛇之拥", "卡西奥佩娅", "Cassiopeia", "蛇女", "卡西", "cassiopeia"]},
    {id:"Chogath", aliases:["虚空恐惧", "科加斯", "Cho'Gath", "Chogath", "ChoGath", "大虫子", "chogath", "cho'gath", "虫子"], detect:["虚空恐惧", "科加斯", "Cho'Gath", "Chogath", "ChoGath", "大虫子", "chogath", "cho'gath"]},
    {id:"Corki", aliases:["英勇投弹手", "库奇", "Corki", "飞机", "corki"], detect:["英勇投弹手", "库奇", "Corki", "飞机", "corki"]},
    {id:"Darius", aliases:["诺克萨斯之手", "德莱厄斯", "Darius", "诺手", "darius"], detect:["诺克萨斯之手", "德莱厄斯", "Darius", "诺手", "darius"]},
    {id:"Diana", aliases:["皎月女神", "黛安娜", "Diana", "皎月", "月女", "diana"], detect:["皎月女神", "黛安娜", "Diana", "皎月", "月女", "diana"]},
    {id:"DrMundo", aliases:["祖安狂人", "蒙多医生", "Dr. Mundo", "DrMundo", "蒙多", "mundo", "drmundo"], detect:["祖安狂人", "蒙多医生", "Dr. Mundo", "DrMundo", "蒙多", "mundo", "drmundo"]},
    {id:"Draven", aliases:["荣耀行刑官", "德莱文", "Draven", "德子", "draven"], detect:["荣耀行刑官", "德莱文", "Draven", "德子", "draven"]},
    {id:"Ekko", aliases:["时间刺客", "艾克", "Ekko", "ekko"], detect:["时间刺客", "艾克", "Ekko", "ekko"]},
    {id:"Elise", aliases:["蜘蛛女皇", "伊莉丝", "Elise", "蜘蛛", "elise"], detect:["蜘蛛女皇", "伊莉丝", "Elise", "蜘蛛", "elise"]},
    {id:"Evelynn", aliases:["痛苦之拥", "伊芙琳", "Evelynn", "寡妇", "evelynn"], detect:["痛苦之拥", "伊芙琳", "Evelynn", "寡妇", "evelynn"]},
    {id:"Ezreal", aliases:["探险家", "伊泽瑞尔", "Ezreal", "EZ", "ez", "伊泽", "小黄毛", "ezreal"], detect:["探险家", "伊泽瑞尔", "Ezreal", "EZ", "ez", "伊泽", "小黄毛", "ezreal"]},
    {id:"Fiddlesticks", aliases:["远古恐惧", "费德提克", "Fiddlesticks", "稻草人", "fiddlesticks", "fiddle"], detect:["远古恐惧", "费德提克", "Fiddlesticks", "稻草人", "fiddlesticks", "fiddle"]},
    {id:"Fiora", aliases:["无双剑姬", "菲奥娜", "Fiora", "剑姬", "fiora"], detect:["无双剑姬", "菲奥娜", "Fiora", "剑姬", "fiora"]},
    {id:"Fizz", aliases:["潮汐海灵", "菲兹", "Fizz", "小鱼人", "鱼人", "fizz"], detect:["潮汐海灵", "菲兹", "Fizz", "小鱼人", "fizz"]},
    {id:"Galio", aliases:["正义巨像", "加里奥", "Galio", "galio"], detect:["正义巨像", "加里奥", "Galio", "galio"]},
    {id:"Gangplank", aliases:["海洋之灾", "普朗克", "Gangplank", "船长", "gangplank", "GP", "gp"], detect:["海洋之灾", "普朗克", "Gangplank", "船长", "gangplank", "GP", "gp"]},
    {id:"Garen", aliases:["德玛西亚之力", "盖伦", "Garen", "大宝剑", "garen"], detect:["德玛西亚之力", "盖伦", "Garen", "大宝剑", "garen"]},
    {id:"Gnar", aliases:["迷失之牙", "纳尔", "Gnar", "小纳尔", "大纳尔", "gnar"], detect:["迷失之牙", "纳尔", "Gnar", "小纳尔", "大纳尔", "gnar"]},
    {id:"Gragas", aliases:["酒桶", "古拉加斯", "Gragas", "gragas"], detect:["酒桶", "古拉加斯", "Gragas", "gragas"]},
    {id:"Graves", aliases:["法外狂徒", "格雷福斯", "Graves", "男枪", "graves"], detect:["法外狂徒", "格雷福斯", "Graves", "男枪", "graves"]},
    {id:"Gwen", aliases:["灵罗娃娃", "格温", "Gwen", "剪刀妹", "gwen"], detect:["灵罗娃娃", "格温", "Gwen", "剪刀妹", "gwen"]},
    {id:"Hecarim", aliases:["战争之影", "赫卡里姆", "Hecarim", "人马", "hecarim"], detect:["战争之影", "赫卡里姆", "Hecarim", "人马", "hecarim"]},
    {id:"Heimerdinger", aliases:["大发明家", "黑默丁格", "Heimerdinger", "大头", "heimerdinger", "heimer"], detect:["大发明家", "黑默丁格", "Heimerdinger", "大头", "heimerdinger", "heimer"]},
    {id:"Hwei", aliases:["异画师", "彗", "Hwei", "hwei"], detect:["异画师", "Hwei", "hwei"]},
    {id:"Illaoi", aliases:["海兽祭司", "俄洛伊", "Illaoi", "触手妈", "illaoi"], detect:["海兽祭司", "俄洛伊", "Illaoi", "触手妈", "illaoi"]},
    {id:"Irelia", aliases:["刀锋舞者", "艾瑞莉娅", "Irelia", "刀妹", "irelia"], detect:["刀锋舞者", "艾瑞莉娅", "Irelia", "刀妹", "irelia"]},
    {id:"Ivern", aliases:["翠神", "艾翁", "Ivern", "ivern"], detect:["翠神", "艾翁", "Ivern", "ivern"]},
    {id:"Janna", aliases:["风暴之怒", "迦娜", "Janna", "风女", "janna"], detect:["风暴之怒", "迦娜", "Janna", "风女", "janna"]},
    {id:"JarvanIV", aliases:["德玛西亚皇子", "嘉文四世", "Jarvan IV", "JarvanIV", "皇子", "嘉文", "jarvan", "jarvan iv", "J4", "j4", "马超"], detect:["德玛西亚皇子", "嘉文四世", "Jarvan IV", "JarvanIV", "皇子", "嘉文", "jarvan", "jarvan iv", "J4", "j4", "马超"]},
    {id:"Jax", aliases:["武器大师", "贾克斯", "Jax", "jax"], detect:["武器大师", "贾克斯", "Jax", "jax"]},
    {id:"Jayce", aliases:["未来守护者", "杰斯", "Jayce", "jayce"], detect:["未来守护者", "杰斯", "Jayce", "jayce"]},
    {id:"Jhin", aliases:["戏命师", "烬", "Jhin", "jhin"], detect:["戏命师", "Jhin", "jhin"]},
    {id:"Jinx", aliases:["暴走萝莉", "金克丝", "Jinx", "jinx"], detect:["暴走萝莉", "金克丝", "Jinx", "jinx"]},
    {id:"KSante", aliases:["纳祖芒荣耀", "奎桑提", "K'Sante", "KSante", "ksante", "k'sante"], detect:["纳祖芒荣耀", "奎桑提", "K'Sante", "KSante", "ksante", "k'sante"]},
    {id:"Kaisa", aliases:["虚空之女", "卡莎", "Kai'Sa", "Kaisa", "KaiSa", "卡伊莎", "kaisa", "kai'sa"], detect:["虚空之女", "卡莎", "Kai'Sa", "Kaisa", "KaiSa", "卡伊莎", "kaisa", "kai'sa"]},
    {id:"Kalista", aliases:["复仇之矛", "卡莉丝塔", "Kalista", "滑板鞋", "kalista"], detect:["复仇之矛", "卡莉丝塔", "Kalista", "滑板鞋", "kalista"]},
    {id:"Karma", aliases:["天启者", "卡尔玛", "Karma", "karma", "扇子妈"], detect:["天启者", "卡尔玛", "Karma", "karma", "扇子妈"]},
    {id:"Karthus", aliases:["死亡颂唱者", "卡尔萨斯", "Karthus", "死歌", "karthus"], detect:["死亡颂唱者", "卡尔萨斯", "Karthus", "死歌", "karthus"]},
    {id:"Kassadin", aliases:["虚空行者", "卡萨丁", "Kassadin", "kassadin", "卡萨"], detect:["虚空行者", "卡萨丁", "Kassadin", "kassadin", "卡萨"]},
    {id:"Katarina", aliases:["不祥之刃", "卡特琳娜", "Katarina", "卡特", "女刀", "katarina", "kata"], detect:["不祥之刃", "卡特琳娜", "Katarina", "卡特", "女刀", "katarina", "kata"]},
    {id:"Kayle", aliases:["正义天使", "凯尔", "Kayle", "kayle", "天使"], detect:["正义天使", "凯尔", "Kayle", "kayle"]},
    {id:"Kayn", aliases:["影流之镰", "凯隐", "Kayn", "kayn"], detect:["影流之镰", "凯隐", "Kayn", "kayn"]},
    {id:"Kennen", aliases:["狂暴之心", "凯南", "Kennen", "电耗子", "kennen"], detect:["狂暴之心", "凯南", "Kennen", "电耗子", "kennen"]},
    {id:"Khazix", aliases:["虚空掠夺者", "卡兹克", "Kha'Zix", "Khazix", "KhaZix", "螳螂", "khazix", "kha'zix"], detect:["虚空掠夺者", "卡兹克", "Kha'Zix", "Khazix", "KhaZix", "螳螂", "khazix", "kha'zix"]},
    {id:"Kindred", aliases:["永猎双子", "千珏", "Kindred", "kindred", "羊灵"], detect:["永猎双子", "千珏", "Kindred", "kindred", "羊灵"]},
    {id:"Kled", aliases:["暴怒骑士", "克烈", "Kled", "kled"], detect:["暴怒骑士", "克烈", "Kled", "kled"]},
    {id:"KogMaw", aliases:["深渊巨口", "克格莫", "Kog'Maw", "KogMaw", "大嘴", "kogmaw", "kog'maw", "kog"], detect:["深渊巨口", "克格莫", "Kog'Maw", "KogMaw", "大嘴", "kogmaw", "kog'maw", "kog"]},
    {id:"Leblanc", aliases:["诡术妖姬", "乐芙兰", "LeBlanc", "Leblanc", "妖姬", "leblanc", "LB", "lb"], detect:["诡术妖姬", "乐芙兰", "LeBlanc", "Leblanc", "妖姬", "leblanc", "LB", "lb"]},
    {id:"LeeSin", aliases:["盲僧", "李青", "Lee Sin", "LeeSin", "瞎子", "lee sin", "leesin"], detect:["盲僧", "李青", "Lee Sin", "LeeSin", "瞎子", "lee sin", "leesin"]},
    {id:"Leona", aliases:["曙光女神", "蕾欧娜", "Leona", "日女", "leona", "曙光"], detect:["曙光女神", "蕾欧娜", "Leona", "日女", "leona", "曙光"]},
    {id:"Lillia", aliases:["含羞蓓蕾", "莉莉娅", "Lillia", "小鹿", "lillia"], detect:["含羞蓓蕾", "莉莉娅", "Lillia", "小鹿", "lillia"]},
    {id:"Lissandra", aliases:["冰霜女巫", "丽桑卓", "Lissandra", "冰女", "lissandra"], detect:["冰霜女巫", "丽桑卓", "Lissandra", "冰女", "lissandra"]},
    {id:"Locke", aliases:["灰烬驱魔人", "洛克", "Locke", "locke"], detect:["灰烬驱魔人", "洛克", "Locke", "locke"]},
    {id:"Lucian", aliases:["圣枪游侠", "卢锡安", "Lucian", "奥巴马", "lucian"], detect:["圣枪游侠", "卢锡安", "Lucian", "奥巴马", "lucian"]},
    {id:"Lulu", aliases:["仙灵女巫", "璐璐", "Lulu", "lulu"], detect:["仙灵女巫", "璐璐", "Lulu", "lulu"]},
    {id:"Lux", aliases:["光辉女郎", "拉克丝", "Lux", "光辉", "lux"], detect:["光辉女郎", "拉克丝", "Lux", "光辉", "lux"]},
    {id:"Malphite", aliases:["熔岩巨兽", "墨菲特", "Malphite", "石头人", "malphite", "石头"], detect:["熔岩巨兽", "墨菲特", "Malphite", "石头人", "malphite"]},
    {id:"Malzahar", aliases:["虚空先知", "玛尔扎哈", "Malzahar", "蚂蚱", "malzahar"], detect:["虚空先知", "玛尔扎哈", "Malzahar", "蚂蚱", "malzahar"]},
    {id:"Maokai", aliases:["扭曲树精", "茂凯", "Maokai", "大树", "maokai"], detect:["扭曲树精", "茂凯", "Maokai", "大树", "maokai"]},
    {id:"MasterYi", aliases:["无极剑圣", "易", "Master Yi", "MasterYi", "剑圣", "易大师", "master yi", "yi"], detect:["无极剑圣", "Master Yi", "MasterYi", "剑圣", "易大师", "master yi", "yi"]},
    {id:"Mel", aliases:["流光镜影", "梅尔", "Mel", "mel"], detect:["流光镜影", "梅尔", "Mel", "mel"]},
    {id:"Milio", aliases:["明烛", "米利欧", "Milio", "milio"], detect:["明烛", "米利欧", "Milio", "milio"]},
    {id:"MissFortune", aliases:["赏金猎人", "厄运小姐", "Miss Fortune", "MissFortune", "女枪", "miss fortune", "mf", "MF"], detect:["赏金猎人", "厄运小姐", "Miss Fortune", "MissFortune", "女枪", "miss fortune", "mf", "MF"]},
    {id:"MonkeyKing", aliases:["齐天大圣", "孙悟空", "Wukong", "MonkeyKing", "猴子", "wukong", "monkey king", "monkeyking", "AP猴"], detect:["齐天大圣", "孙悟空", "Wukong", "MonkeyKing", "猴子", "wukong", "monkey king", "monkeyking", "AP猴"]},
    {id:"Mordekaiser", aliases:["铁铠冥魂", "莫德凯撒", "Mordekaiser", "铁男", "金属大师", "mordekaiser"], detect:["铁铠冥魂", "莫德凯撒", "Mordekaiser", "铁男", "金属大师", "mordekaiser"]},
    {id:"Morgana", aliases:["堕落天使", "莫甘娜", "Morgana", "morgana"], detect:["堕落天使", "莫甘娜", "Morgana", "morgana"]},
    {id:"Naafiri", aliases:["百裂冥犬", "纳亚菲利", "Naafiri", "狗", "naafiri"], detect:["百裂冥犬", "纳亚菲利", "Naafiri", "naafiri"]},
    {id:"Nami", aliases:["唤潮鲛姬", "娜美", "Nami", "nami"], detect:["唤潮鲛姬", "娜美", "Nami", "nami"]},
    {id:"Nasus", aliases:["沙漠死神", "内瑟斯", "Nasus", "狗头", "nasus"], detect:["沙漠死神", "内瑟斯", "Nasus", "狗头", "nasus"]},
    {id:"Nautilus", aliases:["深海泰坦", "诺提勒斯", "Nautilus", "泰坦", "nautilus"], detect:["深海泰坦", "诺提勒斯", "Nautilus", "泰坦", "nautilus"]},
    {id:"Neeko", aliases:["万花通灵", "妮蔻", "Neeko", "neeko"], detect:["万花通灵", "妮蔻", "Neeko", "neeko"]},
    {id:"Nidalee", aliases:["狂野女猎手", "奈德丽", "Nidalee", "豹女", "nidalee"], detect:["狂野女猎手", "奈德丽", "Nidalee", "豹女", "nidalee"]},
    {id:"Nilah", aliases:["不羁之悦", "尼菈", "Nilah", "nilah"], detect:["不羁之悦", "尼菈", "Nilah", "nilah"]},
    {id:"Nocturne", aliases:["永恒梦魇", "魔腾", "Nocturne", "梦魇", "nocturne", "noc"], detect:["永恒梦魇", "魔腾", "Nocturne", "梦魇", "nocturne", "noc"]},
    {id:"Nunu", aliases:["雪原双子", "努努和威朗普", "Nunu & Willump", "Nunu", "Nunu&Willump", "努努", "雪人", "nunu"], detect:["雪原双子", "努努和威朗普", "Nunu & Willump", "Nunu", "Nunu&Willump", "努努", "雪人", "nunu"]},
    {id:"Olaf", aliases:["狂战士", "奥拉夫", "Olaf", "olaf"], detect:["狂战士", "奥拉夫", "Olaf", "olaf"]},
    {id:"Orianna", aliases:["发条魔灵", "奥莉安娜", "Orianna", "发条", "orianna", "ori"], detect:["发条魔灵", "奥莉安娜", "Orianna", "发条", "orianna", "ori"]},
    {id:"Ornn", aliases:["山隐之焰", "奥恩", "Ornn", "ornn"], detect:["山隐之焰", "奥恩", "Ornn", "ornn"]},
    {id:"Pantheon", aliases:["不屈之枪", "潘森", "Pantheon", "潘天帝", "pantheon"], detect:["不屈之枪", "潘森", "Pantheon", "潘天帝", "pantheon"]},
    {id:"Poppy", aliases:["圣锤之毅", "波比", "Poppy", "poppy"], detect:["圣锤之毅", "波比", "Poppy", "poppy"]},
    {id:"Pyke", aliases:["血港鬼影", "派克", "Pyke", "pyke"], detect:["血港鬼影", "派克", "Pyke", "pyke"]},
    {id:"Qiyana", aliases:["元素女皇", "奇亚娜", "Qiyana", "qiyana"], detect:["元素女皇", "奇亚娜", "Qiyana", "qiyana"]},
    {id:"Quinn", aliases:["德玛西亚之翼", "奎因", "Quinn", "quinn"], detect:["德玛西亚之翼", "奎因", "Quinn", "quinn"]},
    {id:"Rakan", aliases:["幻翎", "洛", "Rakan", "rakan"], detect:["幻翎", "Rakan", "rakan"]},
    {id:"Rammus", aliases:["披甲龙龟", "拉莫斯", "Rammus", "龙龟", "rammus"], detect:["披甲龙龟", "拉莫斯", "Rammus", "龙龟", "rammus"]},
    {id:"RekSai", aliases:["虚空遁地兽", "雷克塞", "Rek'Sai", "RekSai", "挖掘机", "rek'sai", "reksai"], detect:["虚空遁地兽", "雷克塞", "Rek'Sai", "RekSai", "挖掘机", "rek'sai", "reksai"]},
    {id:"Rell", aliases:["镕铁少女", "芮尔", "Rell", "rell"], detect:["镕铁少女", "芮尔", "Rell", "rell"]},
    {id:"Renata", aliases:["炼金男爵", "烈娜塔 · 戈拉斯克", "Renata Glasc", "Renata", "RenataGlasc", "烈娜塔", "戈拉斯克", "renata"], detect:["炼金男爵", "烈娜塔 · 戈拉斯克", "Renata Glasc", "Renata", "RenataGlasc", "烈娜塔", "戈拉斯克", "renata"]},
    {id:"Renekton", aliases:["荒漠屠夫", "雷克顿", "Renekton", "鳄鱼", "沙漠屠夫", "renekton", "鳄"], detect:["荒漠屠夫", "雷克顿", "Renekton", "鳄鱼", "沙漠屠夫", "renekton"]},
    {id:"Rengar", aliases:["傲之追猎者", "雷恩加尔", "Rengar", "狮子狗", "rengar"], detect:["傲之追猎者", "雷恩加尔", "Rengar", "狮子狗", "rengar"]},
    {id:"Riven", aliases:["放逐之刃", "锐雯", "Riven", "瑞雯", "瑞文", "riven"], detect:["放逐之刃", "锐雯", "Riven", "瑞雯", "瑞文", "riven"]},
    {id:"Rumble", aliases:["机械公敌", "兰博", "Rumble", "rumble"], detect:["机械公敌", "兰博", "Rumble", "rumble"]},
    {id:"Ryze", aliases:["符文法师", "瑞兹", "Ryze", "光头", "流浪法师", "ryze", "瑞天帝"], detect:["符文法师", "瑞兹", "Ryze", "光头", "流浪法师", "ryze", "瑞天帝"]},
    {id:"Samira", aliases:["沙漠玫瑰", "莎弥拉", "Samira", "samira"], detect:["沙漠玫瑰", "莎弥拉", "Samira", "samira"]},
    {id:"Sejuani", aliases:["北地之怒", "瑟庄妮", "Sejuani", "猪妹", "sejuani"], detect:["北地之怒", "瑟庄妮", "Sejuani", "猪妹", "sejuani"]},
    {id:"Senna", aliases:["涤魂圣枪", "赛娜", "Senna", "奶枪", "senna"], detect:["涤魂圣枪", "赛娜", "Senna", "奶枪", "senna"]},
    {id:"Seraphine", aliases:["星籁歌姬", "萨勒芬妮", "Seraphine", "seraphine", "婉婉"], detect:["星籁歌姬", "萨勒芬妮", "Seraphine", "seraphine", "婉婉"]},
    {id:"Sett", aliases:["腕豪", "瑟提", "Sett", "sett", "万豪"], detect:["腕豪", "瑟提", "Sett", "sett", "万豪"]},
    {id:"Shaco", aliases:["恶魔小丑", "萨科", "Shaco", "小丑", "shaco"], detect:["恶魔小丑", "萨科", "Shaco", "小丑", "shaco"]},
    {id:"Shen", aliases:["暮光之眼", "慎", "Shen", "shen"], detect:["暮光之眼", "Shen", "shen"]},
    {id:"Shyvana", aliases:["龙血武姬", "希瓦娜", "Shyvana", "龙女", "shyvana"], detect:["龙血武姬", "希瓦娜", "Shyvana", "龙女", "shyvana"]},
    {id:"Singed", aliases:["炼金术士", "辛吉德", "Singed", "炼金", "singed"], detect:["炼金术士", "辛吉德", "Singed", "炼金", "singed"]},
    {id:"Sion", aliases:["亡灵战神", "赛恩", "Sion", "老司机", "sion"], detect:["亡灵战神", "赛恩", "Sion", "老司机", "sion"]},
    {id:"Sivir", aliases:["战争女神", "希维尔", "Sivir", "轮子妈", "sivir"], detect:["战争女神", "希维尔", "Sivir", "轮子妈", "sivir"]},
    {id:"Skarner", aliases:["上古领主", "斯卡纳", "Skarner", "蝎子", "skarner", "水晶先锋"], detect:["上古领主", "斯卡纳", "Skarner", "蝎子", "skarner", "水晶先锋"]},
    {id:"Smolder", aliases:["炽炎雏龙", "斯莫德", "Smolder", "小火龙", "smolder"], detect:["炽炎雏龙", "斯莫德", "Smolder", "小火龙", "smolder"]},
    {id:"Sona", aliases:["琴瑟仙女", "娑娜", "Sona", "琴女", "sona", "你琴"], detect:["琴瑟仙女", "娑娜", "Sona", "琴女", "sona", "你琴"]},
    {id:"Soraka", aliases:["众星之子", "索拉卡", "Soraka", "奶妈", "soraka"], detect:["众星之子", "索拉卡", "Soraka", "奶妈", "soraka"]},
    {id:"Swain", aliases:["诺克萨斯统领", "斯维因", "Swain", "乌鸦", "swain"], detect:["诺克萨斯统领", "斯维因", "Swain", "乌鸦", "swain"]},
    {id:"Sylas", aliases:["解脱者", "塞拉斯", "Sylas", "sylas"], detect:["解脱者", "塞拉斯", "Sylas", "sylas"]},
    {id:"Syndra", aliases:["暗黑元首", "辛德拉", "Syndra", "球女", "syndra"], detect:["暗黑元首", "辛德拉", "Syndra", "球女", "syndra"]},
    {id:"TahmKench", aliases:["河流之王", "塔姆", "Tahm Kench", "TahmKench", "蛤蟆", "tahm kench", "tahm"], detect:["河流之王", "塔姆", "Tahm Kench", "TahmKench", "蛤蟆", "tahm kench", "tahm"]},
    {id:"Taliyah", aliases:["岩雀", "塔莉垭", "Taliyah", "taliyah"], detect:["岩雀", "塔莉垭", "Taliyah", "taliyah"]},
    {id:"Talon", aliases:["刀锋之影", "泰隆", "Talon", "男刀", "talon"], detect:["刀锋之影", "泰隆", "Talon", "男刀", "talon"]},
    {id:"Taric", aliases:["瓦洛兰之盾", "塔里克", "Taric", "宝石", "taric"], detect:["瓦洛兰之盾", "塔里克", "Taric", "taric"]},
    {id:"Teemo", aliases:["迅捷斥候", "提莫", "Teemo", "teemo", "蘑菇"], detect:["迅捷斥候", "提莫", "Teemo", "teemo", "蘑菇"]},
    {id:"Thresh", aliases:["魂锁典狱长", "锤石", "Thresh", "thresh"], detect:["魂锁典狱长", "锤石", "Thresh", "thresh"]},
    {id:"Tristana", aliases:["麦林炮手", "崔丝塔娜", "Tristana", "小炮", "tristana"], detect:["麦林炮手", "崔丝塔娜", "Tristana", "小炮", "tristana"]},
    {id:"Trundle", aliases:["巨魔之王", "特朗德尔", "Trundle", "巨魔", "trundle"], detect:["巨魔之王", "特朗德尔", "Trundle", "巨魔", "trundle"]},
    {id:"Tryndamere", aliases:["蛮族之王", "泰达米尔", "Tryndamere", "蛮王", "蛮子", "tryndamere"], detect:["蛮族之王", "泰达米尔", "Tryndamere", "蛮王", "蛮子", "tryndamere"]},
    {id:"TwistedFate", aliases:["卡牌大师", "崔斯特", "Twisted Fate", "TwistedFate", "卡牌", "twisted fate", "tf", "TF"], detect:["卡牌大师", "崔斯特", "Twisted Fate", "TwistedFate", "卡牌", "twisted fate", "tf", "TF"]},
    {id:"Twitch", aliases:["瘟疫之源", "图奇", "Twitch", "老鼠", "twitch"], detect:["瘟疫之源", "图奇", "Twitch", "老鼠", "twitch"]},
    {id:"Udyr", aliases:["兽灵行者", "乌迪尔", "Udyr", "udyr", "萧炎"], detect:["兽灵行者", "乌迪尔", "Udyr", "udyr", "萧炎"]},
    {id:"Urgot", aliases:["无畏战车", "厄加特", "Urgot", "urgot"], detect:["无畏战车", "厄加特", "Urgot", "urgot"]},
    {id:"Varus", aliases:["惩戒之箭", "韦鲁斯", "Varus", "varus"], detect:["惩戒之箭", "韦鲁斯", "Varus", "varus"]},
    {id:"Vayne", aliases:["暗夜猎手", "薇恩", "Vayne", "VN", "vn", "vayne"], detect:["暗夜猎手", "薇恩", "Vayne", "VN", "vn", "vayne"]},
    {id:"Veigar", aliases:["邪恶小法师", "维迦", "Veigar", "小法", "veigar"], detect:["邪恶小法师", "维迦", "Veigar", "小法", "veigar"]},
    {id:"Velkoz", aliases:["虚空之眼", "维克兹", "Vel'Koz", "Velkoz", "VelKoz", "大眼", "velkoz", "vel'koz"], detect:["虚空之眼", "维克兹", "Vel'Koz", "Velkoz", "VelKoz", "大眼", "velkoz", "vel'koz"]},
    {id:"Vex", aliases:["愁云使者", "薇古丝", "Vex", "vex"], detect:["愁云使者", "薇古丝", "Vex", "vex"]},
    {id:"Vi", aliases:["皮城执法官", "蔚", "Vi", "vi"], detect:["皮城执法官", "Vi", "vi"]},
    {id:"Viego", aliases:["破败之王", "佛耶戈", "Viego", "viego", "破败王"], detect:["破败之王", "佛耶戈", "Viego", "viego", "破败王"]},
    {id:"Viktor", aliases:["奥术先驱", "维克托", "Viktor", "三只手", "viktor"], detect:["奥术先驱", "维克托", "Viktor", "三只手", "viktor"]},
    {id:"Vladimir", aliases:["猩红收割者", "弗拉基米尔", "Vladimir", "吸血鬼", "vladimir", "vlad"], detect:["猩红收割者", "弗拉基米尔", "Vladimir", "吸血鬼", "vladimir", "vlad"]},
    {id:"Volibear", aliases:["不灭狂雷", "沃利贝尔", "Volibear", "狗熊", "volibear"], detect:["不灭狂雷", "沃利贝尔", "Volibear", "狗熊", "volibear"]},
    {id:"Warwick", aliases:["祖安怒兽", "沃里克", "Warwick", "狼人", "warwick", "ww", "WW"], detect:["祖安怒兽", "沃里克", "Warwick", "狼人", "warwick", "ww", "WW"]},
    {id:"Xayah", aliases:["逆羽", "霞", "Xayah", "xayah"], detect:["逆羽", "Xayah", "xayah"]},
    {id:"Xerath", aliases:["远古巫灵", "泽拉斯", "Xerath", "xerath"], detect:["远古巫灵", "泽拉斯", "Xerath", "xerath"]},
    {id:"XinZhao", aliases:["德邦总管", "赵信", "Xin Zhao", "XinZhao", "xin zhao", "xinzhao"], detect:["德邦总管", "赵信", "Xin Zhao", "XinZhao", "xin zhao", "xinzhao"]},
    {id:"Yasuo", aliases:["疾风剑豪", "亚索", "Yasuo", "yasuo", "快乐风男", "托儿索"], detect:["疾风剑豪", "亚索", "Yasuo", "yasuo", "快乐风男", "托儿索"]},
    {id:"Yone", aliases:["封魔剑魂", "永恩", "Yone", "yone"], detect:["封魔剑魂", "永恩", "Yone", "yone"]},
    {id:"Yorick", aliases:["牧魂人", "约里克", "Yorick", "掘墓", "yorick"], detect:["牧魂人", "约里克", "Yorick", "掘墓", "yorick"]},
    {id:"Yunara", aliases:["不破之誓", "芸阿娜", "Yunara", "yunara"], detect:["不破之誓", "芸阿娜", "Yunara", "yunara"]},
    {id:"Yuumi", aliases:["魔法猫咪", "悠米", "Yuumi", "猫咪", "yuumi", "猫"], detect:["魔法猫咪", "悠米", "Yuumi", "猫咪", "yuumi"]},
    {id:"Zaahen", aliases:["不落魔锋", "亚恒", "Zaahen", "zaahen"], detect:["不落魔锋", "亚恒", "Zaahen", "zaahen"]},
    {id:"Zac", aliases:["生化魔人", "扎克", "Zac", "zac"], detect:["生化魔人", "扎克", "Zac", "zac"]},
    {id:"Zed", aliases:["影流之主", "劫", "Zed", "zed"], detect:["影流之主", "Zed", "zed"]},
    {id:"Zeri", aliases:["祖安花火", "泽丽", "Zeri", "zeri"], detect:["祖安花火", "泽丽", "Zeri", "zeri"]},
    {id:"Ziggs", aliases:["爆破鬼才", "吉格斯", "Ziggs", "炸弹人", "ziggs"], detect:["爆破鬼才", "吉格斯", "Ziggs", "炸弹人", "ziggs"]},
    {id:"Zilean", aliases:["时光守护者", "基兰", "Zilean", "zilean"], detect:["时光守护者", "基兰", "Zilean", "zilean"]},
    {id:"Zoe", aliases:["暮光星灵", "佐伊", "Zoe", "zoe"], detect:["暮光星灵", "佐伊", "Zoe", "zoe"]},
    {id:"Zyra", aliases:["荆棘之兴", "婕拉", "Zyra", "zyra"], detect:["荆棘之兴", "婕拉", "Zyra", "zyra"]},
  ];

  const normalize = value => String(value).normalize('NFKC').toLowerCase().replace(/[\s·:：_—–.'’]/g, '');
  const aliasIndex = new Map();
  const prepared = champions.map(champion => {
    const aliases = [...new Set(champion.aliases.map(normalize).filter(Boolean))];
    const detect = [...new Set(champion.detect.map(normalize).filter(token => token.length >= 2))];
    aliases.forEach(alias => {
      const list = aliasIndex.get(alias) || [];
      if (!list.includes(champion.id)) list.push(champion.id);
      aliasIndex.set(alias, list);
    });
    return { id: champion.id, aliases, detect };
  });
  const byId = new Map(prepared.map(champion => [champion.id, champion]));
  function championsForAlias(term) {
    const key = normalize(term);
    if (!key) return [];
    return (aliasIndex.get(key) || []).map(id => byId.get(id)).filter(Boolean);
  }
  function expandTerm(term) {
    const found = championsForAlias(term);
    if (!found.length) return [];
    return [...new Set(found.flatMap(champion => champion.aliases))];
  }
  function championsInText(text) {
    const haystack = normalize(text);
    if (!haystack) return [];
    return prepared.filter(champion => champion.detect.some(token => haystack.includes(token)) || champion.aliases.some(alias => alias.length < 2 && haystack === alias));
  }
  function enrich(parts) {
    const text = Array.isArray(parts) ? parts.filter(Boolean).join(' ') : String(parts || '');
    const extra = [];
    const seen = new Set();
    const consider = champion => {
      if (!champion || seen.has(champion.id)) return;
      seen.add(champion.id);
      extra.push(...champion.aliases);
    };
    (Array.isArray(parts) ? parts : [text]).forEach(part => championsForAlias(part).forEach(consider));
    championsInText(text).forEach(consider);
    return extra;
  }
  window.HeroAliases = { champions: prepared, expandTerm, championsInText, championsForAlias, enrich, normalize };
})();
