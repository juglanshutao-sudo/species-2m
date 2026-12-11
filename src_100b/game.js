(()=>{
// Latin spellings of ordinary people's names, shown in every language except Chinese.
const NL_TOK={"early": {"阿卡": "Aka", "纳鲁": "Naru", "伊塔": "Ita", "乌安": "Wuan", "阿罗": "Aro", "桑努": "Sanu", "塔姆": "Tam", "洛卡": "Loka", "伊拉": "Ila", "娜拉": "Nala", "乌玛": "Uma", "阿沙": "Asha", "艾纳": "Aina", "米卡": "Mika", "苏安": "Suan", "塔娅": "Taya", "岩雀": "Rockfinch", "赤石": "Redstone", "小鹿": "Fawn", "北风": "Northwind", "芦苇": "Reed", "细雨": "Drizzle", "白羽": "Whitefeather", "星火": "Starfire"}, "japan": {"太郎": "Taro", "一郎": "Ichiro", "次郎": "Jiro", "义直": "Yoshinao", "清次": "Seiji", "新吉": "Shinkichi", "宗助": "Sosuke", "彦三": "Hikozo", "定吉": "Sadakichi", "康平": "Kohei", "健太": "Kenta", "健一": "Ken'ichi", "修一": "Shuichi", "清志": "Kiyoshi", "清太": "Seita", "庄吉": "Shokichi", "寅吉": "Torakichi", "定次郎": "Sadajiro", "茂吉": "Mokichi", "源助": "Gensuke", "友吉": "Tomokichi", "正夫": "Masao", "宏": "Hiroshi", "信夫": "Nobuo", "一平": "Ippei", "直人": "Naoto", "洋介": "Yosuke", "诚": "Makoto", "稔": "Minoru", "义男": "Yoshio", "武志": "Takeshi", "仁": "Hitoshi", "浩二": "Koji", "春夫": "Haruo", "雅人": "Masato", "胜次": "Katsuji", "光男": "Mitsuo", "吉郎": "Kichiro", "嘉一": "Kaichi", "文太": "Bunta", "宗吉": "Sokichi", "新太": "Shinta", "庄助": "Shosuke", "次平": "Jihei", "长吉": "Chokichi", "银次": "Ginji", "阿菊": "O-Kiku", "阿梅": "O-Ume", "小春": "Koharu", "阿松": "O-Matsu", "小夜": "Sayo", "阿鹤": "O-Tsuru", "铃": "Suzu", "千代": "Chiyo", "志乃": "Shino", "阿花": "O-Hana", "千代子": "Chiyoko", "富美": "Fumi", "登美": "Tomi", "房子": "Fusako", "节子": "Setsuko", "八重": "Yae", "阿竹": "O-Take", "静江": "Shizue", "鹤子": "Tsuruko", "绫子": "Ayako", "咲": "Saki", "时江": "Tokie", "芳子": "Yoshiko", "千春": "Chiharu", "初江": "Hatsue", "美代": "Miyo", "清": "Kiyo", "百合": "Yuri", "早苗": "Sanae", "惠": "Megumi", "信子": "Nobuko", "秋子": "Akiko", "冬子": "Fuyuko", "阿绢": "O-Kinu", "阿染": "O-Some", "阿雪": "O-Yuki", "阿鹭": "O-Sagi", "阿藤": "O-Fuji", "阿常": "O-Tsune", "阿绫": "O-Aya", "阿叶": "O-Yo", "石井": "Ishii", "田中": "Tanaka", "藤原": "Fujiwara", "佐藤": "Sato", "山本": "Yamamoto", "小林": "Kobayashi", "高桥": "Takahashi", "井上": "Inoue", "松田": "Matsuda", "铃木": "Suzuki", "渡边": "Watanabe", "伊藤": "Ito", "中村": "Nakamura", "斋藤": "Saito", "山田": "Yamada", "佐佐木": "Sasaki", "山口": "Yamaguchi", "松本": "Matsumoto", "木村": "Kimura", "林": "Hayashi", "清水": "Shimizu", "山崎": "Yamazaki", "森": "Mori", "阿部": "Abe", "池田": "Ikeda", "桥本": "Hashimoto", "石川": "Ishikawa", "前田": "Maeda", "藤田": "Fujita", "冈田": "Okada", "长谷川": "Hasegawa", "村上": "Murakami", "近藤": "Kondo", "坂本": "Sakamoto", "远藤": "Endo", "青木": "Aoki", "藤井": "Fujii", "西村": "Nishimura", "福田": "Fukuda", "太田": "Ota", "三浦": "Miura", "竹内": "Takeuchi", "中岛": "Nakajima", "小川": "Ogawa", "高田": "Takada", "宫本": "Miyamoto", "平野": "Hirano", "星野": "Hoshino", "黑田": "Kuroda", "东野": "Higashino", "山下": "Yamashita", "岛田": "Shimada", "水野": "Mizuno", "小野": "Ono", "大野": "Ono"}, "korea": {"敏洙": "Min-su", "在贤": "Jae-hyun", "成浩": "Seong-ho", "东旭": "Dong-uk", "俊浩": "Jun-ho", "志勋": "Ji-hun", "永植": "Young-sik", "相宇": "Sang-woo", "炳哲": "Byung-chul", "光洙": "Kwang-su", "正浩": "Jeong-ho", "泰民": "Tae-min", "贤宇": "Hyun-woo", "石甫": "Seok-bo", "大成": "Dae-seong", "德守": "Deok-su", "斗植": "Du-sik", "万石": "Man-seok", "甲石": "Gap-seok", "顺吉": "Sun-gil", "成万": "Seong-man", "奉吉": "Bong-gil", "敏俊": "Min-jun", "道允": "Do-yun", "时宇": "Si-woo", "俊瑞": "Jun-seo", "夏俊": "Ha-jun", "宇振": "Woo-jin", "在民": "Jae-min", "承宪": "Seung-heon", "东建": "Dong-geon", "贤俊": "Hyun-jun", "智恩": "Ji-eun", "秀珍": "Su-jin", "敏静": "Min-jeong", "惠英": "Hye-young", "善美": "Seon-mi", "恩惠": "Eun-hye", "玉顺": "Ok-sun", "英淑": "Young-suk", "美京": "Mi-kyung", "贞淑": "Jeong-suk", "恩珠": "Eun-ju", "瑞妍": "Seo-yeon", "智媛": "Ji-won", "恩智": "Eun-ji", "顺伊": "Sun-i", "粉伊": "Bun-i", "末顺": "Mal-sun", "福姬": "Bok-hee", "秀妍": "Su-yeon", "河恩": "Ha-eun", "智友": "Ji-woo", "瑞允": "Seo-yun", "夏恩": "Ha-eun", "允瑞": "Yun-seo", "多恩": "Da-eun", "彩媛": "Chae-won", "明淑": "Myeong-suk", "贞子": "Jeong-ja", "顺任": "Sun-im", "英姬": "Young-hee", "金": "Kim", "李": "Lee", "朴": "Park", "崔": "Choi", "郑": "Jeong", "姜": "Kang", "赵": "Cho", "尹": "Yoon", "张": "Jang", "林": "Lim", "韩": "Han", "吴": "Oh", "徐": "Seo", "申": "Shin", "权": "Kwon", "黄": "Hwang", "安": "Ahn", "宋": "Song", "柳": "Ryu", "洪": "Hong", "全": "Jeon", "高": "Ko", "文": "Moon", "梁": "Yang", "孙": "Son", "裴": "Bae", "白": "Baek", "许": "Heo", "南": "Nam", "卢": "Noh"}, "vietnam": {"文雄": "Văn Hùng", "文明": "Văn Minh", "明俊": "Minh Tuấn", "德胜": "Đức Thắng", "春长": "Xuân Trường", "光海": "Quang Hải", "国宝": "Quốc Bảo", "文安": "Văn An", "成功": "Thành Công", "文勇": "Văn Dũng", "玉山": "Ngọc Sơn", "德寿": "Đức Thọ", "文战": "Văn Chiến", "友福": "Hữu Phúc", "春福": "Xuân Phúc", "世荣": "Thế Vinh", "克孝": "Khắc Hiếu", "文才": "Văn Tài", "氏兰": "Thị Lan", "氏梅": "Thị Mai", "氏香": "Thị Hương", "秋江": "Thu Giang", "玉英": "Ngọc Anh", "氏和": "Thị Hòa", "凤": "Phượng", "春花": "Xuân Hoa", "氏莲": "Thị Liên", "金银": "Kim Ngân", "氏燕": "Thị Yến", "青竹": "Thanh Trúc", "氏翠": "Thị Thúy", "秋菊": "Thu Cúc", "氏玄": "Thị Huyền", "明珠": "Minh Châu", "阮": "Nguyễn", "陈": "Trần", "黎": "Lê", "范": "Phạm", "黄": "Hoàng", "潘": "Phan", "武": "Vũ", "邓": "Đặng", "裴": "Bùi", "杜": "Đỗ", "胡": "Hồ", "吴": "Ngô", "段": "Đoàn", "林": "Lâm", "丁": "Đinh", "郑": "Trịnh"}, "india": {"阿南达": "Ananda", "拉维": "Ravi", "戈帕尔": "Gopal", "南达": "Nanda", "阿迪蒂亚": "Aditya", "维贾亚": "Vijaya", "苏达尔山": "Sudarshan", "德瓦": "Deva", "马达夫": "Madhav", "维什努": "Vishnu", "阿肖克": "Ashok", "维克拉姆": "Vikram", "钱德拉": "Chandra", "帕万": "Pavan", "阿尔琼": "Arjun", "卡兰": "Karan", "拉詹": "Rajan", "苏里亚": "Surya", "拉梅什": "Ramesh", "马赫什": "Mahesh", "克里希纳": "Krishna", "维奈": "Vinay", "贾亚": "Jaya", "巴斯卡尔": "Bhaskar", "拉古": "Raghu", "莫汉": "Mohan", "卡皮尔": "Kapil", "纳文": "Naveen", "尼拉杰": "Neeraj", "桑贾伊": "Sanjay", "拉凯什": "Rakesh", "巴拉特": "Bharat", "萨钦": "Sachin", "西达尔特": "Siddharth", "普拉卡什": "Prakash", "希夫": "Shiv", "纳拉扬": "Narayan", "格文德": "Govind", "达摩达尔": "Damodar", "帕塔布": "Pratap", "米拉": "Meera", "乌玛": "Uma", "卡维塔": "Kavita", "卡玛拉": "Kamala", "拉塔": "Lata", "高丽": "Gauri", "西塔": "Sita", "玛拉": "Mala", "帕德玛": "Padma", "沙萝迦": "Saroja", "萨维特丽": "Savitri", "阿努帕玛": "Anupama", "迪帕": "Deepa", "吉塔": "Gita", "塔拉": "Tara", "安贾莉": "Anjali", "妮莎": "Nisha", "罗希妮": "Rohini", "苏妮塔": "Sunita", "阿尔蒂": "Aarti", "帕尔瓦蒂": "Parvati", "迦耶特丽": "Gayatri", "拉迪卡": "Radhika", "拉丽塔": "Lalita", "乌莎": "Usha", "雷努卡": "Renuka", "萨罗贾": "Saroja", "拉克希米": "Lakshmi", "尼鲁帕玛": "Nirupama", "卡吉尔": "Kajal", "纳莉妮": "Nalini", "桑吉塔": "Sangita", "普莉娅": "Priya", "科马尔": "Komal", "马杜": "Madhu", "蒂普蒂": "Tripti", "普娜姆": "Poonam", "希玛": "Hema", "沙希": "Shashi", "阿帕尔娜": "Aparna", "达塔": "Datta", "森": "Sen", "达斯": "Das", "拉奥": "Rao", "古普塔": "Gupta", "库马尔": "Kumar", "夏尔马": "Sharma", "辛格": "Singh", "普拉萨德": "Prasad", "班纳吉": "Banerjee", "穆克吉": "Mukherjee", "查特吉": "Chatterjee", "博斯": "Bose", "罗伊": "Roy", "戈什": "Ghosh", "乔杜里": "Chaudhary", "德赛": "Desai", "帕特尔": "Patel", "梅塔": "Mehta", "沙阿": "Shah", "乔希": "Joshi", "奈尔": "Nair", "雷迪": "Reddy", "拉纳": "Rana", "萨克塞纳": "Saxena", "提瓦里": "Tiwari", "潘迪": "Pandey", "特里帕蒂": "Tripathi", "萨哈": "Saha", "瓦尔马": "Verma", "阿加瓦尔": "Agarwal", "索尼": "Soni", "达万": "Dhawan", "杜贝": "Dubey", "帕尔": "Pal", "巴特": "Bhatt", "比斯瓦斯": "Biswas", "巴苏": "Basu", "米什拉": "Mishra"}, "indoModern": {"阿里夫": "Arif", "拉赫曼": "Rahman", "阿迪": "Adi", "巴尤": "Bayu", "哈桑": "Hasan", "里扎": "Riza", "法里德": "Farid", "达尔马": "Darma", "维迪": "Widi", "德维安": "Dewan", "阿古斯": "Agus", "哈迪": "Hadi", "苏里亚": "Surya", "法查尔": "Fajar", "法兹里": "Fazri", "拉赫马特": "Rahmat", "尤素夫": "Yusuf", "萨利姆": "Salim", "亨德拉": "Hendra", "班邦": "Bambang", "埃科": "Eko", "维万": "Wiwan", "艾哈迈德": "Ahmad", "伊尔凡": "Irfan", "迪马斯": "Dimas", "古纳万": "Gunawan", "拉姆丹": "Ramdan", "尤迪": "Yudi", "安德里": "Andri", "卢克曼": "Lukman", "达尼": "Dani", "阿克巴": "Akbar", "阿尤": "Ayu", "拉妮": "Rani", "蒂卡": "Tika", "尤莉": "Yuli", "维达": "Wida", "蒂薇": "Dewi", "玛雅": "Maya", "丽娜": "Rina", "拉赫玛": "Rahma", "妮萨": "Nisa", "萨尔玛": "Salma", "西蒂": "Siti", "伊卡": "Ika", "丽斯塔": "Rista", "诺维": "Novi", "普特丽": "Putri", "恩达": "Endah", "英妲": "Inda", "阿妮莎": "Anisa", "尤妮": "Yuni", "尤莉娅": "Yulia", "娜迪娅": "Nadia", "伊达": "Ida", "梅兰蒂": "Melati", "尤维塔": "Yuvita", "里斯玛": "Risma", "维娜": "Wina", "妮娅": "Nia", "维蒂": "Widi", "拉蒂": "Ratih", "卡蒂卡": "Kartika", "阿德莉娜": "Adelina", "普特拉": "Putra", "萨普特拉": "Saputra", "维贾亚": "Wijaya", "萨里": "Sari", "普拉塔玛": "Pratama", "努格拉哈": "Nugraha", "库斯马": "Kusuma", "普拉博沃": "Prabowo", "维博沃": "Wibowo", "哈迪安托": "Hadianto", "苏桑托": "Susanto", "拉哈约": "Rahayu", "哈亚特": "Hayat", "乌塔马": "Utama", "阿迪亚": "Adiya", "维多多": "Widodo", "普尔诺莫": "Purnomo", "维纳塔": "Winata", "维拉万": "Wirawan", "潘格斯图": "Pangestu", "菲特里": "Fitri", "乌塔米": "Utami", "塞蒂亚万": "Setiawan", "阿古斯蒂安": "Agustian", "普尔巴": "Purba", "普尔纳马": "Purnama", "德维": "Dewi"}, "southeast": {"阿贡": "Agung", "瓦扬": "Wayan", "古德": "Gede", "达尔马": "Darma", "阿南": "Anan", "苏拉": "Sura", "詹达": "Chanda", "维拉": "Wira", "索克": "Sok", "蒙": "Mong", "洛": "Lo", "维猜": "Wichai", "披耶": "Phraya", "素拉": "Sura", "坤猜": "Khunchai", "颂猜": "Somchai", "玛尼": "Mani", "达拉": "Dara", "苏湾": "Suwan", "銮": "Luang", "占提": "Chanthi", "阿塔": "Atta", "苏曼": "Suman", "达图": "Datu", "苏提": "Suthi", "古奈": "Kunai", "蓬拉": "Phonla", "班亚": "Banya", "斯丽": "Sri", "蒂薇": "Dewi", "阿尤": "Ayu", "占塔": "Chanta", "拉蒂": "Ratih", "阿妮": "Ani", "玛雅": "Maya", "玛丽": "Mali", "素丽": "Suri", "芭达": "Bada", "娜拉": "Nara", "索帕": "Sopha", "布萨": "Busa", "诺拉": "Nora", "妮拉": "Nila", "占帕": "Champa", "班迪": "Bandi", "苏妮": "Suni", "萨尼": "Sani", "维妮": "Wini", "玛莱": "Malai", "苏万娜": "Suwanna", "达妮": "Dani", "利拉": "Lila", "蒂拉": "Tila", "班妲": "Banda", "苏达": "Suda", "稻香": "Ricefield", "雨季": "Rainseason", "白鹭": "Egret", "河湾": "Riverbend", "木棉": "Kapok", "棕榈湾": "Palmbay", "雨后谷": "Raindale", "椰树村": "Coconut Village", "河上渡口": "Ferry", "金稻坡": "Goldrice Slope", "雾谷": "Mistvale", "莲塘": "Lotuspond", "东河村": "Eastriver Village", "白沙洲": "Whitesand", "山脚村": "Hillfoot", "竹林寨": "Bamboo Hamlet", "芒果园": "Mango Grove", "银叶坡": "Silverleaf", "清水岸": "Clearwater", "南港": "Southport", "东岸": "Eastbank", "渔网村": "Netvillage", "芦苇湾": "Reedbay", "绿田": "Greenfield", "山雨": "Mountainrain"}, "tamil": {"坎南": "Kannan", "马兰": "Malan", "塞尔万": "Selvan", "阿鲁兰": "Arulan", "维兰": "Veeran", "帕兰尼": "Palani", "库马兰": "Kumaran", "穆图": "Muthu", "拉曼": "Raman", "苏布拉马尼": "Subramani", "卡尔提克": "Karthik", "森蒂尔": "Senthil", "阿拉甘": "Alagan", "穆鲁甘": "Murugan", "卡蒂雷桑": "Kathiresan", "维韦克": "Vivek", "阿南坦": "Anantan", "马尼": "Mani", "戈文丹": "Govindan", "坦加拉杰": "Thangaraj", "阿里武": "Arivu", "乌达亚": "Udaya", "巴拉": "Bala", "阿肖甘": "Asokan", "伊兰科": "Ilango", "阿拉温丹": "Aravindan", "佩鲁马尔": "Perumal", "维拉萨米": "Veerasamy", "瓦莉": "Valli", "卡妮": "Kani", "阿穆达": "Amudha", "米娜": "Meena", "蓬妮": "Ponni", "卡亚尔": "Kayal", "坦加姆": "Thangam", "塞尔薇": "Selvi", "阿比拉米": "Abirami", "安达尔": "Andal", "帕瓦伊": "Pavai", "玛杜米塔": "Madhumitha", "伊妮雅": "Iniya", "库穆达": "Kumudha", "莉拉": "Leela", "卡纳吉": "Kannagi", "泰纳莫莉": "Thenmozhi", "玛尼梅加莱": "Manimegalai", "莫莉": "Mozhi", "瓦迪武": "Vadivu", "罗哈妮": "Rohini", "扬妮": "Yamini", "赛尔瓦妮": "Selvarani", "穆迪拉西": "Mudhirasi", "阿穆塔": "Amutha", "维贾亚": "Vijaya", "帕瓦娜": "Pavana", "普妮塔": "Punitha", "纳塔拉詹": "Natarajan", "拉詹": "Rajan", "维拉潘": "Veerappan", "萨米纳坦": "Saminathan", "甘地桑": "Gandhisan", "坦加韦尔": "Thangavel", "马尼卡姆": "Manickam", "桑卡兰": "Sankaran", "钱德兰": "Chandran", "瓦苏德万": "Vasudevan", "帕拉尼萨米": "Palanisamy", "拉贾戈帕尔": "Rajagopal", "帕提班": "Parthiban", "帕拉尼阿潘": "Palaniappan"}, "iran": {"阿尔达希尔": "Ardashir", "巴赫拉姆": "Bahram", "纳尔塞": "Narseh", "霍尔米兹德": "Hormizd", "瓦尔丹": "Vardan", "米赫尔达特": "Mihrdat", "沙普尔": "Shapur", "法尔哈德": "Farhad", "阿扎特": "Azat", "阿尔沙克": "Arshak", "贝赫拉姆": "Behram", "阿拉什": "Arash", "纳里曼": "Nariman", "罗斯塔姆": "Rostam", "达里安": "Darian", "凯霍斯鲁": "Kaikhosrow", "凯卡乌斯": "Kaikavus", "霍斯鲁": "Khosrow", "博尔佐伊": "Borzoy", "格尔沙斯普": "Garshasp", "萨姆": "Sam", "扎尔": "Zal", "伊斯凡迪亚尔": "Esfandiyar", "帕巴格": "Papak", "帕尔斯": "Pars", "米尔班": "Mihrban", "法里博尔兹": "Fariborz", "巴赫曼": "Bahman", "阿娜希塔": "Anahita", "鲁达贝": "Rudabeh", "阿扎德": "Azadeh", "帕丽": "Pari", "阿尔忒米西亚": "Artemisia", "古尔娜尔": "Gulnar", "霍玛": "Homa", "米特拉": "Mitra", "戈尔杜耶": "Gordiya", "迪娜格": "Dinag", "阿塔班努": "Artabanu", "法兰吉斯": "Farangis", "古尔达法丽德": "Gordafarid", "塔赫米娜": "Tahmina", "霍姆娅": "Homay", "布兰": "Boran", "阿扎尔米多赫特": "Azarmidokht", "帕丽卓": "Parizad", "古尔沙赫": "Gulshah", "迪尔娅": "Dilya", "苏珊": "Susan", "纳希德": "Nahid", "法兰吉丝": "Farangiz", "米赫兰吉兹": "Mihrangiz", "赛塔蕾": "Setareh", "米娜": "Mina", "罗克莎娜": "Roxana", "沙赫巴努": "Shahbanu", "米赫尔": "Mihr", "达里乌什": "Dariush", "米赫兰": "Mihran", "苏伦": "Suren", "卡伦": "Karen", "达比尔": "Dabir", "帕尔斯人": "the Persian", "山口人": "of the Pass", "东谷人": "of the East Valley", "赫卡尼亚人": "the Hyrcanian", "西河人": "of the West River", "帕提亚人": "the Parthian", "石渠人": "of the Stone Canal", "高地人": "the Highlander", "驿道边": "of the Post Road", "丝路人": "of the Silk Road", "麦地人": "of the Wheatfields", "雪山谷": "of the Snow Valley", "枣园人": "of the Date Grove"}, "persian": {"礼萨": "Reza", "侯赛因": "Hossein", "阿巴斯": "Abbas", "马吉德": "Majid", "巴赫拉姆": "Bahram", "哈米德": "Hamid", "法尔哈德": "Farhad", "纳赛尔": "Naser", "阿米尔": "Amir", "哈桑": "Hassan", "贾瓦德": "Javad", "阿里礼萨": "Alireza", "法尔赞": "Farzan", "佩曼": "Peyman", "帕尔萨": "Parsa", "达里尤什": "Dariush", "阿什坎": "Ashkan", "卡姆兰": "Kamran", "费里敦": "Fereydun", "沙欣": "Shahin", "纳维德": "Navid", "拉明": "Ramin", "法尔希德": "Farshid", "阿尔曼": "Arman", "莫森": "Mohsen", "阿夫辛": "Afshin", "沙普尔": "Shapur", "索赫拉布": "Sohrab", "拉赫曼": "Rahman", "阿卜杜拉": "Abdollah", "穆罕默德": "Mohammad", "马哈茂德": "Mahmoud", "法丽德": "Farideh", "设林": "Shirin", "蕾拉": "Leila", "帕丽萨": "Parisa", "雅丝敏": "Yasmin", "玛丽亚姆": "Maryam", "萨拉": "Sara", "尼卢法尔": "Niloufar", "纳尔吉丝": "Narges", "沙赫尔扎德": "Shahrzad", "法蒂玛": "Fatemeh", "哈尼耶": "Haniyeh", "佐赫拉": "Zohreh", "帕万内": "Parvaneh", "罗娅": "Roya", "索玛娅": "Somayeh", "阿扎德": "Azadeh", "法尔扎娜": "Farzaneh", "达莉娅": "Dariya", "阿芙莎奈": "Afsaneh", "帕丽娜兹": "Parinaz", "内达": "Neda", "纳希德": "Nahid", "芭哈蕾": "Bahareh", "西敏": "Simin", "玛赫莎": "Mahsa", "古丽": "Goli", "蕾哈内": "Reyhaneh", "比塔": "Bita", "梅利卡": "Melika", "阿祖": "Arezu", "法伊泽": "Faezeh", "侯赛尼": "Hosseini", "拉希米": "Rahimi", "卡里米": "Karimi", "阿米尼": "Amini", "努里": "Nouri", "侯赛因扎德": "Hosseinzadeh", "阿巴西": "Abbasi", "马赫达维": "Mahdavi", "伊斯梅利": "Esmaili", "塔巴塔巴伊": "Tabatabai", "贾法里": "Jafari", "穆萨维": "Mousavi", "拉马扎尼": "Ramazani", "巴赫蒂亚里": "Bakhtiari", "贾利利": "Jalili", "纳贾菲": "Najafi", "艾哈迈迪": "Ahmadi", "雷扎伊": "Rezaei", "萨法里": "Safari", "哈希米": "Hashemi", "扎雷": "Zare", "扎德": "Zadeh", "沙里菲": "Sharifi", "莫拉迪": "Moradi", "穆罕默迪": "Mohammadi", "阿德利": "Adeli", "萨迪吉": "Sadeghi", "纳德里": "Naderi"}, "swahili": {"贾马尔": "Jamal", "哈桑": "Hassan", "贾法尔": "Jafar", "哈米西": "Hamisi", "卡西姆": "Kassim", "朱马": "Juma", "哈米德": "Hamid", "阿里": "Ali", "姆维尼": "Mwinyi", "萨义德": "Said", "贾比尔": "Jabir", "哈吉": "Haji", "阿卜杜拉": "Abdallah", "巴拉卡": "Baraka", "拉希迪": "Rashidi", "拉贾布": "Rajab", "阿卜杜勒": "Abdul", "苏莱曼": "Suleiman", "奥斯曼": "Osman", "姆巴拉克": "Mbarak", "扎基": "Zaki", "塔里克": "Tariq", "扎伊德": "Zaid", "亚辛": "Yasin", "巴卡里": "Bakari", "萨米": "Sami", "奥马里": "Omari", "萨利姆": "Salim", "乌马里": "Umari", "阿米娜": "Amina", "莱拉": "Laila", "扎伊娜布": "Zainab", "阿莎": "Asha", "哈利玛": "Halima", "玛丽亚姆": "Mariam", "阿米拉": "Amira", "法蒂玛": "Fatuma", "雷赫玛": "Rehema", "内玛": "Nema", "瓦尔达": "Warda", "娜迪拉": "Nadira", "萨比娜": "Sabina", "布希拉": "Bushira", "菲尔达乌丝": "Firdaus", "朱玛娜": "Jumana", "祖赫拉": "Zuhura", "赛达": "Saida", "茹凯亚": "Rukaiya", "萨尔玛": "Salma", "迪娜": "Dina", "阿姆拉": "Amra", "萨菲亚": "Safia", "哈迪娅": "Hadiya", "娜吉玛": "Najma", "萨布里娜": "Sabrina", "哈比巴": "Habiba", "琳达": "Linda", "马苏德": "Masoud", "谢赫": "Sheikh", "马布鲁克": "Mabrouk", "哈米斯": "Hamisi", "阿卜迪": "Abdi", "萨义迪": "Saidi", "哈马迪": "Hamadi", "祖贝里": "Zubeiri", "穆巴拉克": "Mubarak", "马瓦利": "Mawali", "贾马利": "Jamali", "马苏迪": "Masudi", "卡拉马": "Karama", "姆卡帕": "Mkapa", "哈鲁尼": "Haruni", "姆温多": "Mwindo"}, "nileLate": {"阿波罗": "Apollo", "塞拉皮翁": "Serapion", "赫拉克利德斯": "Herakleides", "托勒迈奥斯": "Ptolemaios", "哈里波克拉特斯": "Harpokrates", "伊西多罗斯": "Isidoros", "阿基拉斯": "Achillas", "季米特里奥斯": "Demetrios", "阿波罗尼奥斯": "Apollonios", "狄奥斯库罗斯": "Dioskouros", "赫耳墨斯": "Hermes", "菲拉蒙": "Philammon", "尤多罗斯": "Eudoros", "皮洛斯": "Pyrrhos", "忒翁": "Theon", "帕福努提奥斯": "Paphnoutios", "赫利奥多罗斯": "Heliodoros", "奥里翁": "Orion", "欧克利德": "Eukleides", "墨南德": "Menandros", "尼卡诺尔": "Nikanor", "阿明塔斯": "Amyntas", "伊西多尔": "Isidore", "索塔斯": "Sotas", "马里诺斯": "Marinos", "约安尼斯": "Ioannes", "赫拉伊斯": "Herais", "塔伊斯": "Thais", "尤多西娅": "Eudoxia", "克莱娅": "Kleia", "贝勒尼基": "Berenike", "索菲娅": "Sophia", "菲罗忒拉": "Philotera", "克娄狄娅": "Klaudia", "安菲忒娅": "Amphitheia", "伊西多拉": "Isidora", "塔西翁": "Tasion", "克丽托": "Klito", "索特莉娅": "Soteria", "赫耳弥奥涅": "Hermione", "狄迪墨": "Didyme", "阿斯克勒庇娅": "Asklepia", "伊瑞妮": "Eirene", "赫利俄多拉": "Heliodora", "泽诺比娅": "Zenobia", "欧律狄刻": "Eurydike", "阿尔西诺厄": "Arsinoe", "尼卡瑞忒": "Nikarete", "忒娥多拉": "Theodora", "尤菲米娅": "Euphemia", "卡莉丝忒": "Kalliste", "阿波罗尼娅": "Apollonia", "马尔基娅": "Marcia", "河湾人": "of the River Bend", "南岸人": "of the South Bank", "船工之家": "of the Boatmen's House", "渡口人": "of the Ferry", "亚历山大里亚人": "of Alexandria", "北岸人": "of the North Bank", "奥克西林库斯人": "of Oxyrhynchus", "谷仓户": "of the Granary", "棕榈岸": "of the Palm Shore", "沙洲人": "of the Sandbar", "捕鱼户": "of the Fishers' House", "西岸人": "of the West Bank", "陶院户": "of the Potters' Court", "东市人": "of the East Market", "海门人": "of the Sea Gate", "白沙岸": "of the White Sands", "石桥户": "of the Stone Bridge", "谷渠人": "of the Grain Canal", "灯塔边": "of the Lighthouse", "榕荫里": "of the Banyan Shade"}, "westAncient": {"纳布·伊丁": "Nabu-iddin", "伊鲁姆": "Ilum", "巴鲁": "Balu", "阿达德": "Adad", "拉马苏": "Lamassu", "恩利尔": "Enlil", "伊丁": "Iddin", "伊什梅": "Ishme", "阿比拉姆": "Abiram", "阿比苏": "Abisu", "阿希塔布": "Ahitab", "伊什塔尔丁": "Ishtar-iddin", "纳丁": "Nadin", "贝勒乌苏尔": "Bel-usur", "舒鲁马": "Shuruma", "伊里布": "Iribu", "萨马什": "Samash", "阿舒尔": "Ashur", "西努赫": "Sinuhe", "扎吉吉": "Zagigi", "舒伊利舒": "Shu-ilishu", "塔拉姆": "Taram", "达甘": "Dagan", "亚迪努": "Yadinu", "哈尼什": "Hanish", "萨拉鲁": "Salalu", "乌尔南穆": "Ur-Nammu", "纳姆塔尔": "Namtar", "萨贡": "Sargon", "拉巴希": "Labashi", "扎库": "Zakku", "塔里布": "Taribu", "巴尼": "Bani", "伊鲁苏": "Ilusu", "萨迪": "Sadi", "古杜": "Gudu", "卡鲁": "Kalu", "伊娜娜": "Inanna", "塔什美图": "Tashmetu", "阿玛特": "Amat", "尼娜": "Nina", "贝拉特": "Belat", "阿雅": "Aya", "塔巴妮": "Tabni", "伊拉特": "Ilat", "阿拉特": "Arat", "贝尔蒂娅": "Beltiya", "阿比什蒂": "Abishti", "阿玛吉娜": "Amagina", "乌布拉": "Ubla", "达姆琪娜": "Damkina", "塔丽塔": "Talita", "亚拉娅": "Yalaya", "沙拉": "Shala", "努伽": "Nuga", "伊鲁莎": "Ilusha", "穆比拉特": "Mubilat", "兰姆阿尼": "Lamm-ani", "塔米娅": "Tamia", "阿马希": "Amahi", "阿迪姆": "Adim", "西拉娅": "Silaya", "艾亚娜": "Ayana", "巴乌": "Bau", "尼娜娅": "Ninaya", "拉姆娅": "Lamya", "伊什哈拉": "Ishhara", "陶工之子": "son of the Potter", "河西人": "of the West River", "织户之家": "of the Weavers' House", "来自东渠": "from the East Canal", "南渠人": "of the South Canal", "陶户之家": "of the Potters' House", "芦苇渡": "of the Reed Ferry", "牧羊人家": "of the Shepherds' House", "盐道边": "of the Salt Road", "木梁巷": "of Timber Lane", "枣园户": "of the Date Grove", "城西人": "of the West City", "河湾人": "of the River Bend", "砖窑户": "of the Brick Kiln", "谷仓人": "of the Granary", "南门户": "of the South Gate", "芦席人": "the Mat-weaver", "石阶户": "of the Stone Steps", "东岸人": "of the East Bank", "井边人": "of the Well", "旧城人": "of the Old City", "泥塔人": "of the Mud Tower", "长渠人": "of the Long Canal", "渡桥户": "of the Ferry Bridge", "织坊人": "of the Weaving House"}, "west": {"哈桑": "Hasan", "奥马尔": "Omar", "优素福": "Yusuf", "伊斯梅尔": "Ismail", "哈立德": "Khalid", "阿里": "Ali", "萨利姆": "Salim", "易卜拉欣": "Ibrahim", "穆萨": "Musa", "卡里姆": "Karim", "艾哈迈德": "Ahmad", "阿卜杜拉": "Abdullah", "萨义德": "Said", "法伊萨尔": "Faisal", "阿卜杜勒拉赫曼": "Abd al-Rahman", "哈姆扎": "Hamza", "奥斯曼": "Uthman", "萨巴赫": "Sabah", "巴希尔": "Bashir", "祖海尔": "Zuhair", "纳比勒": "Nabil", "马哈茂德": "Mahmud", "哈立姆": "Halim", "哈鲁恩": "Harun", "尤尼斯": "Yunus", "扎卡里亚": "Zakariya", "萨米尔": "Samir", "瓦利德": "Walid", "纳赛尔": "Nasser", "哈比卜": "Habib", "贾比尔": "Jabir", "阿巴斯": "Abbas", "哈基姆": "Hakim", "马万": "Marwan", "拉希德": "Rashid", "优努斯": "Younus", "塔里克": "Tariq", "伊德里斯": "Idris", "卡西姆": "Qasim", "法蒂玛": "Fatima", "莱拉": "Layla", "玛丽亚姆": "Maryam", "扎伊娜布": "Zaynab", "阿伊莎": "Aisha", "阿米娜": "Amina", "萨尔玛": "Salma", "雅斯敏": "Yasmin", "纳迪娅": "Nadia", "哈迪贾": "Khadija", "拉妮娅": "Rania", "丽姆": "Reem", "努尔": "Nur", "萨娜": "Sana", "马纳尔": "Manal", "萨菲娅": "Safiya", "玛莉卡": "Malika", "阿米拉": "Amira", "萨米拉": "Samira", "拉希达": "Rashida", "瑞玛": "Rima", "哈比芭": "Habiba", "海法": "Haifa", "穆妮拉": "Munira", "阿迪莱": "Adila", "丽玛": "Rima", "萨哈尔": "Sahar", "赫巴": "Hiba", "达莉娅": "Dalia", "拉赫玛": "Rahma", "娜瓦尔": "Nawal", "扎赫拉": "Zahra", "拉蒂法": "Latifa", "拉玛": "Rama", "哈拉": "Hala", "娜吉娅": "Najiya", "苏阿德": "Suad", "芭丝玛": "Basma", "本·哈桑": "ibn Hasan", "本·优素福": "ibn Yusuf", "本·穆萨": "ibn Musa", "本·萨利姆": "ibn Salim", "赛义德": "Sayyid", "法里德": "Farid", "祖贝尔": "Zubair", "雅各布": "Yaqub", "阿明": "Amin", "苏莱曼": "Sulayman", "阿萨德": "Asad", "马赫迪": "Mahdi", "亚辛": "Yasin", "拉曼": "Rahman", "哈菲兹": "Hafiz"}, "mediterranean": {"盖乌斯": "Gaius", "马库斯": "Marcus", "提图斯": "Titus", "卢基乌斯": "Lucius", "费利克斯": "Felix", "尼坎德罗斯": "Nikandros", "腓力": "Philippos", "狄奥尼西奥斯": "Dionysios", "克里昂": "Kleon", "奥卢斯": "Aulus", "德基穆斯": "Decimus", "塞克斯图斯": "Sextus", "奎图斯": "Quintus", "普布利乌斯": "Publius", "提比略": "Tiberius", "瓦罗": "Varro", "盖尔曼": "Germanus", "波利比乌斯": "Polybios", "德米特里奥斯": "Demetrios", "克莱奥墨涅斯": "Kleomenes", "泰奥多罗斯": "Theodoros", "尼科劳斯": "Nikolaos", "奥勒留": "Aurelius", "塞维鲁斯": "Severus", "格拉库斯": "Gracchus", "卢菲努斯": "Rufinus", "诺尼乌斯": "Nonius", "卡托": "Cato", "马鲁斯": "Marus", "阿盖乌斯": "Argaeus", "庞培": "Pompeius", "伊里涅乌斯": "Irenaeus", "利西马科斯": "Lysimachos", "阿加托斯": "Agathos", "尤利娅": "Julia", "奥克塔维娅": "Octavia", "莉维娅": "Livia", "福斯塔": "Fausta", "普里玛": "Prima", "菲拉": "Phila", "泰娅诺": "Theano", "墨利忒": "Melite", "阿瑞忒": "Arete", "克劳狄娅": "Claudia", "科尔内利娅": "Cornelia", "瓦莱里娅": "Valeria", "塞维拉": "Severa", "玛尔琪娅": "Marcia", "特蕾娅": "Theia", "普布莉娅": "Publia", "卢琪娅": "Lucia", "维比娅": "Vibia", "普里斯卡": "Prisca", "伊瑞涅": "Eirene", "克莱奥": "Kleo", "阿斯帕西娅": "Aspasia", "忒娥多拉": "Theodora", "安提戈涅": "Antigone", "阿尔西诺厄": "Arsinoe", "卡莉斯托": "Kallisto", "黛米特拉": "Demetra", "泽诺比娅": "Zenobia", "娜伊丝": "Nais", "欧多拉": "Eudora", "蓓萝": "Bero", "安东妮娅": "Antonia", "普拉西狄娅": "Placidia", "瓦莱里乌斯": "Valerius", "弗拉维乌斯": "Flavius", "科尔内利乌斯": "Cornelius", "塞孔杜斯": "Secundus", "尤利乌斯": "Julius", "塞尔维利乌斯": "Servilius", "安东尼乌斯": "Antonius", "奥克塔维乌斯": "Octavius", "克劳狄乌斯": "Claudius", "埃米利乌斯": "Aemilius", "曼利乌斯": "Manlius", "梅特鲁斯": "Metellus", "卢基利乌斯": "Lucilius", "安涅乌斯": "Annaeus", "韦图里乌斯": "Veturius", "萨尔维乌斯": "Salvius", "波尔基乌斯": "Porcius", "维比乌斯": "Vibius", "赫拉克利德": "Herakleides", "尼科马库斯": "Nikomachos", "阿波罗多罗斯": "Apollodoros", "阿提卡人": "the Athenian", "山城人": "of the Hill Town", "克里特人": "the Cretan", "港口人": "of the Harbor", "洛克里人": "the Locrian"}, "europe": {"托马斯": "Thomas", "马丁": "Martin", "彼得": "Peter", "扬": "Jan", "约翰": "Johann", "伊万": "Ivan", "雅各布": "Jakob", "安德烈": "Andrei", "尼古拉": "Nikola", "亨利": "Henri", "保罗": "Paul", "马泰奥": "Matteo", "艾蒂安": "Étienne", "米歇尔": "Michel", "皮埃尔": "Pierre", "路易": "Louis", "卢卡": "Luca", "尼科洛": "Niccolò", "乔瓦尼": "Giovanni", "阿尔贝托": "Alberto", "托尔斯滕": "Torsten", "奥拉夫": "Olaf", "雅各": "Jacob", "安东": "Anton", "帕维尔": "Pavel", "谢尔盖": "Sergei", "米哈伊尔": "Mikhail", "扬内克": "Janek", "米洛什": "Miloš", "约瑟夫": "Josef", "海因里希": "Heinrich", "弗里德里希": "Friedrich", "奥托": "Otto", "恩斯特": "Ernst", "菲利普": "Philipp", "康拉德": "Konrad", "埃米尔": "Emil", "奥斯卡": "Oskar", "亚瑟": "Arthur", "罗伯特": "Robert", "乔治": "George", "埃德蒙": "Edmund", "西蒙": "Simon", "埃利亚斯": "Elias", "雨果": "Hugo", "格雷戈尔": "Gregor", "鲁道夫": "Rudolf", "阿尔诺": "Arno", "伊萨克": "Isaak", "古斯塔夫": "Gustav", "威廉": "Wilhelm", "艾伯特": "Albert", "安娜": "Anna", "伊丽莎白": "Elisabeth", "海伦娜": "Helena", "阿格妮丝": "Agnieszka", "玛格丽特": "Margarete", "卡塔琳娜": "Katharina", "索菲娅": "Sofia", "玛尔塔": "Marta", "贝娅特丽丝": "Beatrice", "约翰娜": "Johanna", "玛丽": "Marie", "埃莉诺": "Eleanor", "艾格尼丝": "Agnes", "伊达": "Ida", "尤利娅": "Julia", "卡罗琳": "Caroline", "塞西尔": "Cécile", "萝莎莉": "Rosalie", "路易莎": "Luisa", "伊莎贝尔": "Isabelle", "布丽吉特": "Brigitte", "马格达莱娜": "Magdalena", "安东尼娅": "Antonia", "伊丽娜": "Irina", "维拉": "Vera", "娜佳": "Nadya", "奥尔加": "Olga", "伊莉娅": "Ilia", "尤迪特": "Judit", "阿德莱德": "Adelheid", "卡特琳": "Katrin", "埃尔莎": "Elsa", "格蕾特": "Grete", "露西娅": "Lucia", "特蕾莎": "Teresa", "维多利亚": "Viktoria", "简": "Jane", "奥黛丽": "Audrey", "露丝": "Ruth", "艾娃": "Eva", "伊莲": "Elaine", "克拉拉": "Clara", "伊迪丝": "Edith", "娜塔莉": "Natalie", "伊冯娜": "Yvonne", "诺拉": "Nora", "米娜": "Mina", "塞西莉娅": "Cecilia", "阿尔玛": "Alma", "路易丝": "Louise", "米勒": "Müller", "施密特": "Schmidt", "贝克": "Becker", "彼得森": "Petersen", "诺瓦克": "Nowak", "杜邦": "Dupont", "泰勒": "Taylor", "费舍尔": "Fischer", "克劳斯": "Krause", "布朗": "Brown", "沃克": "Walker", "库珀": "Cooper", "贝内特": "Bennett", "克拉克": "Clark", "威廉斯": "Williams", "哈里斯": "Harris", "摩尔": "Moore", "刘易斯": "Lewis", "杜朗": "Durand", "勒鲁瓦": "Leroy", "佩蒂": "Petit", "莫罗": "Moreau", "卢梭": "Rousseau", "加尼耶": "Garnier", "拉科斯特": "Lacoste", "韦伯": "Weber", "瓦格纳": "Wagner", "霍夫曼": "Hoffmann", "施奈德": "Schneider", "舒尔茨": "Schulz", "科赫": "Koch", "鲍尔": "Bauer", "迈尔": "Meyer", "鲁索": "Russo", "罗西": "Rossi", "马里诺": "Marino", "罗马诺": "Romano", "科斯塔": "Costa", "贝利尼": "Bellini", "孔蒂": "Conti", "贝尔蒂": "Berti", "沃伊切赫": "Wojciech", "科瓦尔斯基": "Kowalski", "泽林斯基": "Zieliński", "瓦西里耶夫": "Vasiliev", "彼得罗夫": "Petrov", "伊万诺夫": "Ivanov", "斯米尔诺夫": "Smirnov", "洛伦岑": "Lorenzen", "拉尔森": "Larsson", "安德森": "Andersson", "林德": "Lind", "尼尔森": "Nilsson", "扬森": "Jansen", "梅耶尔": "Meijer", "德弗里斯": "de Vries", "范戴克": "van Dijk", "斯文松": "Svensson", "埃里克松": "Eriksson", "穆勒": "Muller", "戈尔斯基": "Górski", "贝格": "Berg", "费舍": "Fisch", "卡尔松": "Karlsson", "布鲁克纳": "Bruckner", "博伊尔": "Boyle", "马伦": "Mallon"}, "egypt": {"阿蒙摩斯": "Amenmose", "霍里": "Hori", "帕内赫西": "Panehsy", "帕赫里": "Paheri", "哈伊": "Khay", "潘赫西": "Panhesy", "纳赫特": "Nakht", "门图": "Mentu", "伊姆霍特普": "Imhotep", "哈普": "Hapu", "哈艾姆瓦塞": "Khaemwaset", "帕塞尔": "Paser", "拉摩斯": "Ramose", "帕内杰姆": "Panedjem", "乌杰哈托": "Udjahorresne", "卡伊": "Kai", "尼塞苏": "Nisesu", "图提摩斯": "Thutmose", "佩皮": "Pepi", "奈赫西": "Nehesy", "佩涅布": "Penebu", "梅鲁": "Meru", "门凯": "Menkai", "阿蒙埃姆哈特": "Amenemhat", "帕迪阿蒙": "Padiamun", "佩特奥西里斯": "Petosiris", "帕舍杜": "Pashedu", "图提": "Tuthi", "赫里霍尔": "Herihor", "伊普伊": "Ipuy", "安凯夫": "Ankhef", "门图霍特普": "Mentuhotep", "梅丽特": "Merit", "塔伊塞特": "Taiset", "穆特梅里": "Mutemeri", "娜芙蕾": "Nefre", "亨努特": "Henut", "伊西特": "Iset", "塔赫内特": "Takhenet", "奈杰梅特": "Nedjemet", "萨特阿蒙": "Sitamun", "穆特诺杰梅特": "Mutnodjmet", "塔奈赫梅特": "Tanehemet", "塔塞瑞特": "Taseret", "赫特菲尔丝": "Hetepheres", "凯佩西特": "Kepesit", "伊妮娅": "Inia", "塔穆特": "Tamut", "塔娜丝": "Tanas", "塔乌赛尔": "Tawosret", "梅瑞特阿蒙": "Meritamun", "森涅布": "Seneb", "伊泰特": "Itet", "海努特塔维": "Henuttawy", "贝克塔蒙": "Beketamun", "塔拜凯特": "Tabaket", "塔舒": "Tashu", "玛雅": "Maya", "蒂亚": "Tiye", "穆特霍特普": "Muthotep", "河湾人": "of the River Bend", "棕榈园人": "of the Palm Garden", "陶户之家": "of the Potters' House", "南渠人": "of the South Canal", "渡口人": "of the Ferry", "芦苇塘": "of the Reed Pond", "磨房户": "of the Mill House", "麦场人": "of the Threshing Floor", "水渠边": "of the Canal Side", "陶窑户": "of the Pottery Kiln", "棕榈地": "of the Palm Field", "北田户": "of the North Fields", "西村人": "of the West Village", "驳船家": "of the Barge House", "谷仓边": "of the Granary", "东岸人": "of the East Bank", "河岛人": "of the River Isle", "石阶户": "of the Stone Steps", "矮屋村": "of the Low Houses", "长坡户": "of the Long Slope", "尼罗河南岸": "of the Nile's South Bank", "河堤人": "of the Riverbank", "西港": "of the West Harbor"}, "africa": {"科菲": "Kofi", "夸梅": "Kwame", "科乔": "Kojo", "夸库": "Kwaku", "奥卢": "Olu", "阿德": "Ade", "萨努": "Sanu", "穆萨": "Musa", "科阿梅": "Kouame", "雅库巴": "Yakuba", "阿约德勒": "Ayodele", "巴巴通德": "Babatunde", "阿金": "Akin", "阿德巴约": "Adebayo", "奥贡": "Ogun", "阿金拉德": "Akinlade", "奥拉瓦莱": "Olawale", "科瓦米": "Kwami", "夸西": "Kwasi", "科瓦库": "Kwaku", "塞库": "Sekou", "马马杜": "Mamadou", "苏莱曼": "Suleiman", "阿马杜": "Amadou", "萨利夫": "Salif", "巴卡里": "Bakary", "拉明": "Lamine", "阿杜": "Adu", "夸比纳": "Kwabena", "夸梅纳": "Kwamena", "阿德昆勒": "Adekunle", "凯因德": "Kehinde", "泰沃": "Taiwo", "科拉": "Kola", "代伊": "Dayo", "阿达马": "Adama", "图雷": "Toure", "阿玛": "Ama", "阿夸": "Akua", "阿杜瓦": "Adwoa", "阿贝娜": "Abena", "阿基瓦": "Akiwa", "阿米娜": "Amina", "萨拉": "Sarah", "阿约": "Ayo", "亚娅": "Yaa", "法图": "Fatou", "阿贝米": "Abimbola", "阿约米德": "Ayomide", "博拉": "Bola", "博塞": "Bose", "叶通德": "Yetunde", "阿德托昆博": "Adetokunbo", "阿黛": "Ade", "莫伦尼凯": "Morenike", "阿尤米": "Ayomi", "伊耶": "Iye", "阿基娅": "Akia", "阿科苏阿": "Akosua", "阿菲娅": "Afia", "阿弗娅": "Afua", "阿吉奥娅": "Agyeiwaa", "米娜塔": "Minata", "库姆巴": "Kumba", "马丽亚玛": "Mariama", "法蒂": "Fati", "宾图": "Bintu", "艾萨塔": "Aissata", "阿米纳塔": "Aminata", "纳菲萨": "Nafisa", "娅辛": "Yacine", "胡利娅": "Julia", "阿达娅": "Adaya", "法图玛": "Fatoumata", "阿德奥拉": "Adeola", "阿德耶米": "Adeyemi", "巴洛贡": "Balogun", "奥科罗": "Okoro", "迪亚洛": "Diallo", "萨诺": "Sano", "奥卢瓦莱": "Oluwale", "阿金托拉": "Akintola", "奥科耶": "Okoye", "恩沃苏": "Nwosu", "奥科夫": "Okafor", "奥比": "Obi", "阿布巴卡尔": "Abubakar", "恩迪亚耶": "Ndiaye", "凯塔": "Keita", "西塞": "Cisse", "科内": "Kone", "特拉奥雷": "Traore", "库利巴利": "Coulibaly", "卡马拉": "Camara", "巴": "Ba", "索乌": "Sow", "法耶": "Faye", "博阿滕": "Boateng", "门萨": "Mensah", "奥乌苏": "Owusu", "奥塞": "Osei", "阿多": "Addo", "阿萨莫阿": "Asamoah", "阿杰曼": "Agyeman", "恩克鲁玛": "Nkrumah", "阿克拉西": "Akrasi", "奥科福": "Okofo", "丹夸": "Dankwa"}, "americaEarly": {"巴拉姆": "Balam", "阿豪": "Ahau", "伊察姆": "Itzam", "基尼奇": "Kinich", "纳乌阿": "Nahua", "夸乌特利": "Cuauhtli", "托奇特利": "Tochtli", "科阿特尔": "Coatl", "卡纳尔": "Kanal", "阿卡尔": "Akal", "恰克": "Chaak", "萨克": "Sak", "卡维尔": "Kawil", "阿温": "Awin", "埃克": "Ek", "阿哈乌": "Ajaw", "帕卡尔": "Pakal", "乌卡纳尔": "Ukanal", "卡维尔查克": "Kawil Chaak", "哈萨乌": "Hasaw", "亚什": "Yax", "伊赫": "Ih", "奥塞洛特尔": "Ocelotl", "夸乌特莫克": "Cuauhtemoc", "奥林": "Ollin", "特佩乌": "Tepeu", "特拉洛克": "Tlaloc", "尤卡特尔": "Yohcatl", "阿卡特尔": "Acatl", "索洛特尔": "Xolotl", "特拉科特尔": "Tlacotl", "托纳提乌": "Tonatiuh", "伊茨特利": "Itztli", "伊什切尔": "Ixchel", "伊什奇克": "Ixquic", "萨西尔": "Sasil", "希洛嫩": "Xilonen", "索奇特尔": "Xochitl", "米娅瓦特尔": "Miahuatl", "梅茨特利": "Metztli", "基亚维特尔": "Quiahuitl", "伊什塔布": "Ixtab", "娜阿尔": "Na'al", "伊什卡亚": "Ixkaya", "萨克妮克": "Saknik", "伊莎兹": "Ixaz", "伊什查克": "Ixchak", "伊什卡维尔": "Ixkawil", "伊什阿温": "Ixawin", "纳伊": "Nai", "萨西尔哈": "Sasilha", "奇马尔玛": "Chimalma", "奇瓦": "Chiwa", "伊兹塔": "Izta", "米斯特利": "Mixtli", "伊特萨": "Itza", "科约尔": "Coyol", "阿亚乌特尔": "Ayauhtli", "查尔奇": "Chalchi", "夸乌什": "Cuauxi", "纳耶莉": "Nayeli", "萨卡特尔": "Zacatl", "夸特莉库": "Coatlicue", "阿措西": "Atzotzi", "玉米": "Maize", "雨水": "Rainwater", "河湾": "River Bend", "白云": "White Cloud", "石阶": "Stone Steps", "雨林边": "Forest's Edge", "盐湖岸": "Salt Lake", "白花谷": "White Flower Vale", "西玉米坡": "West Maize Slope", "赤土": "Red Earth", "鹿径": "Deer Trail", "清泉湾": "Clear Spring", "蓝鸟": "Bluebird", "薄雾岭": "Mist Ridge", "绿羽": "Green Feather", "蜂房": "Beehive", "晒谷地": "Threshing Ground", "东水泽": "East Marsh", "旧石路": "Old Stone Road", "山门": "Mountain Gate", "乌云": "Dark Cloud", "雁阵": "Goose Flight", "羽冠": "Plume", "豹影": "Jaguar Shadow", "玉溪": "Jade Creek", "墨岩": "Ink Rock", "棕榈谷": "Palm Vale"}, "andes": {"因蒂": "Inti", "图帕克": "Tupac", "瓦曼": "Waman", "鲁米": "Rumi", "阿马鲁": "Amaru", "库西": "Kusi", "坎查": "Kancha", "瓦伊纳": "Wayna", "帕查克": "Pachak", "孔多尔": "Kuntur", "帕查": "Pacha", "楚基": "Chuki", "皮斯科": "Pisqu", "万卡": "Wanka", "马尤": "Mayu", "科查": "Qucha", "楚利": "Churi", "安卡": "Anka", "卡里": "Qari", "丘奇": "Chuqi", "康多里": "Kunturi", "坦博": "Tampu", "查斯基": "Chaski", "温图尔": "Wintur", "亚瓦尔": "Yawar", "曼科": "Manqu", "威拉科查": "Wiraqucha", "阿塔瓦尔": "Atawalpa", "萨里": "Sari", "塔里": "Tari", "阿查": "Acha", "基利亚": "Killa", "苏玛克": "Sumaq", "西萨": "Sisa", "丘斯卡": "Chuska", "帕里亚": "Paria", "乌米娜": "Umina", "奇斯卡": "Chiska", "科丽": "Quri", "楚斯皮": "Chuspi", "米斯基": "Misky", "阿利娅": "Aliya", "伊玛": "Ima", "奎拉娅": "Quilla", "莎拉": "Sara", "帕查娅": "Pachaya", "苏里": "Suri", "基丘": "Kichu", "卡丽娅": "Kalia", "米娜": "Mina", "乌尔皮": "Urpi", "瓦伊塔": "Wayta", "阿利亚娅": "Aliyaya", "科察": "Qucha", "图伊娅": "Tuya", "奇斯卡娅": "Chiskaya", "纳伊拉": "Naira", "瓦里": "Wari", "卡拉": "Kara", "萨伊丽": "Sairi", "库伊莉": "Kuyri", "山谷": "Valley", "细雨": "Drizzle", "白石": "White Stone", "高谷": "High Valley", "青坡": "Green Slope", "南梯田": "South Terrace", "羊驼路": "Llama Trail", "雪山脚": "Snowfoot", "盐田": "Salt Pans", "东石桥": "East Stone Bridge", "麦色坡": "Wheat Slope", "云隘": "Cloud Pass", "赤岭": "Red Ridge", "崖边村": "Cliffside", "石屋": "Stone House", "鹰谷": "Eagle Valley", "石渠": "Stone Canal", "芦苇坡": "Reed Slope", "雨后山谷": "Rainvale", "北河湾": "North Bend", "青石": "Bluestone", "草坡": "Grass Slope", "松石": "Turquoise", "山涧": "Ravine", "石阶": "Stone Steps", "冰泉": "Ice Spring"}, "spanish": {"米格尔": "Miguel", "路易斯": "Luis", "胡安": "Juan", "卡洛斯": "Carlos", "迭戈": "Diego", "拉斐尔": "Rafael", "罗萨里奥": "Rosario", "何塞": "José", "塞巴斯蒂安": "Sebastián", "马特奥": "Mateo", "马丁": "Martín", "佩德罗": "Pedro", "安东尼奥": "Antonio", "曼努埃尔": "Manuel", "弗朗西斯科": "Francisco", "加布里埃尔": "Gabriel", "阿尔瓦罗": "Álvaro", "伊格纳西奥": "Ignacio", "劳尔": "Raúl", "费尔南多": "Fernando", "埃米利奥": "Emilio", "埃斯特班": "Esteban", "赫苏斯": "Jesús", "哈维尔": "Javier", "马科斯": "Marcos", "塞尔希奥": "Sergio", "丹尼尔": "Daniel", "路西亚诺": "Luciano", "圣地亚哥": "Santiago", "阿德里安": "Adrián", "冈萨洛": "Gonzalo", "吉列尔莫": "Guillermo", "安德烈斯": "Andrés", "莱昂": "León", "胡里奥": "Julio", "尼古拉斯": "Nicolás", "恩里克": "Enrique", "奥斯卡": "Óscar", "费利佩": "Felipe", "维克托": "Víctor", "露西亚": "Lucía", "玛利亚": "María", "伊内斯": "Inés", "卡门": "Carmen", "安娜": "Ana", "克拉拉": "Clara", "露易莎": "Luisa", "加布里埃拉": "Gabriela", "埃莱娜": "Elena", "伊莎贝尔": "Isabel", "罗莎": "Rosa", "路易莎": "Louisa", "伊娃": "Eva", "阿德拉": "Adela", "瓦莱丽娅": "Valeria", "安德烈娅": "Andrea", "娜塔莉娅": "Natalia", "罗萨莉娅": "Rosalía", "帕乌拉": "Paula", "何塞菲娜": "Josefina", "布兰卡": "Blanca", "特蕾莎": "Teresa", "帕特里夏": "Patricia", "阿莉西亚": "Alicia", "卡塔莉娜": "Catalina", "洛拉": "Lola", "伊雷妮": "Irene", "阿玛莉娅": "Amalia", "塞西莉娅": "Cecilia", "艾米莉娅": "Emilia", "莱奥诺尔": "Leonor", "洛雷娜": "Lorena", "莱蒂西娅": "Leticia", "玛丽亚娜": "Mariana", "格拉谢拉": "Graciela", "多洛雷丝": "Dolores", "弗洛伦西娅": "Florencia", "露贝卡": "Rebeca", "埃斯梅拉达": "Esmeralda", "加西亚": "García", "罗哈斯": "Rojas", "洛佩斯": "López", "托雷斯": "Torres", "马丁内斯": "Martínez", "佩雷斯": "Pérez", "里韦拉": "Rivera", "科尔特斯": "Cortés", "冈萨雷斯": "González", "桑切斯": "Sánchez", "罗德里格斯": "Rodríguez", "埃尔南德斯": "Hernández", "费尔南德斯": "Fernández", "希门尼斯": "Jiménez", "莫雷诺": "Moreno", "罗梅罗": "Romero", "阿尔瓦雷斯": "Álvarez", "鲁伊斯": "Ruiz", "纳瓦罗": "Navarro", "拉米雷斯": "Ramírez", "苏亚雷斯": "Suárez", "穆尼奥斯": "Muñoz", "奥尔特加": "Ortega", "德尔加多": "Delgado", "卡斯蒂略": "Castillo", "莫拉莱斯": "Morales", "格雷罗": "Guerrero", "努涅斯": "Núñez", "莫利纳": "Molina", "埃雷拉": "Herrera", "门多萨": "Mendoza", "巴尔加斯": "Vargas", "卡斯特罗": "Castro", "维加": "Vega", "塞拉诺": "Serrano", "卡布雷拉": "Cabrera", "马林": "Marín", "罗萨莱斯": "Rosales", "阿科斯塔": "Acosta", "索托": "Soto", "罗萨斯": "Rosas", "贝拉斯克斯": "Velázquez", "比利亚": "Villa", "萨拉萨尔": "Salazar", "蒙特罗": "Montero"}, "north": {"詹姆斯": "James", "威廉": "William", "丹尼尔": "Daniel", "托马斯": "Thomas", "利亚姆": "Liam", "本杰明": "Benjamin", "约瑟夫": "Joseph", "马修": "Matthew", "亨利": "Henry", "爱德华": "Edward", "查尔斯": "Charles", "乔治": "George", "亚历山大": "Alexander", "约翰": "John", "杰克": "Jack", "亨特": "Hunter", "伊桑": "Ethan", "利奥": "Leo", "塞缪尔": "Samuel", "诺亚": "Noah", "卢卡斯": "Lucas", "迈克尔": "Michael", "安德鲁": "Andrew", "克里斯托弗": "Christopher", "乔纳森": "Jonathan", "大卫": "David", "卢克": "Luke", "乔舒亚": "Joshua", "内森": "Nathan", "罗伯特": "Robert", "奥利弗": "Oliver", "菲利普": "Philip", "保罗": "Paul", "亨德森": "Henderson", "卡尔": "Carl", "亚伦": "Aaron", "卡梅伦": "Cameron", "路易斯": "Louis", "加布里埃尔": "Gabriel", "杰里米": "Jeremy", "塞巴斯蒂安": "Sebastian", "哈里": "Harry", "艾萨克": "Isaac", "瑞安": "Ryan", "艾玛": "Emma", "艾米莉": "Emily", "玛格丽特": "Margaret", "露丝": "Ruth", "伊丽莎白": "Elizabeth", "玛丽": "Mary", "索菲娅": "Sophia", "安娜": "Anna", "凯瑟琳": "Katherine", "格蕾丝": "Grace", "艾丽丝": "Alice", "简": "Jane", "玛蒂尔达": "Matilda", "克莱尔": "Claire", "伊迪丝": "Edith", "诺拉": "Nora", "夏洛特": "Charlotte", "米娅": "Mia", "奥利维娅": "Olivia", "艾娃": "Ava", "梅根": "Megan", "艾琳": "Irene", "安妮": "Annie", "塞西莉亚": "Cecilia", "露西": "Lucy", "艾芙琳": "Evelyn", "伊莎贝拉": "Isabella", "萨拉": "Sarah", "乔安娜": "Joanna", "海伦": "Helen", "丽贝卡": "Rebecca", "薇奥拉": "Viola", "萝丝": "Rose", "茱莉娅": "Julia", "塔拉": "Tara", "菲奥娜": "Fiona", "埃莉诺": "Eleanor", "奥黛丽": "Audrey", "多萝西": "Dorothy", "维多利亚": "Victoria", "艾莉森": "Alison", "莱拉": "Lyla", "茱恩": "June", "朱迪": "Judy", "蒂娜": "Tina", "史密斯": "Smith", "威尔逊": "Wilson", "布朗": "Brown", "米勒": "Miller", "戴维斯": "Davis", "罗宾逊": "Robinson", "安德森": "Anderson", "琼斯": "Jones", "约翰逊": "Johnson", "威廉姆斯": "Williams", "贝克": "Baker", "泰勒": "Taylor", "沃克": "Walker", "怀特": "White", "刘易斯": "Lewis", "李": "Lee", "霍尔": "Hall", "艾伦": "Allen", "扬": "Young", "格林": "Green", "金": "King", "赖特": "Wright", "斯科特": "Scott", "特纳": "Turner", "哈里斯": "Harris", "格雷": "Gray", "罗斯": "Ross", "摩根": "Morgan", "库珀": "Cooper", "彼得森": "Peterson", "费舍尔": "Fisher", "伍德": "Wood", "伯恩斯": "Burns", "沃德": "Ward", "菲利普斯": "Phillips", "沃森": "Watson", "贝内特": "Bennett", "科林斯": "Collins", "普莱斯": "Price", "里德": "Reed", "布鲁克斯": "Brooks", "凯利": "Kelly", "桑德斯": "Sanders", "科尔": "Cole", "福斯特": "Foster", "詹金斯": "Jenkins", "鲍威尔": "Powell", "佩里": "Perry", "朗": "Long", "帕克": "Parker", "福特": "Ford", "海斯": "Hayes", "博伊德": "Boyd", "汉密尔顿": "Hamilton", "奥尼尔": "O'Neill", "麦克唐纳": "McDonald", "贝尔": "Bell", "坎贝尔": "Campbell", "格雷厄姆": "Graham"}, "eastafrica": {"阿贝贝": "Abebe", "海尔": "Haile", "特斯法耶": "Tesfaye", "格塔丘": "Getachew", "奥蒂诺": "Otieno", "卡马乌": "Kamau", "姆万吉": "Mwangi", "基普乔格": "Kipchoge", "奥乔拉": "Ochola", "伊萨亚斯": "Isaias", "约哈内斯": "Yohannes", "穆格": "Mugo", "基巴基": "Kibaki", "恩贡吉": "Ngugi", "瓦伊纳伊纳": "Wainaina", "奥佩卡": "Opeka", "鲁托": "Ruto", "穆塞韦": "Museveni", "卡加梅": "Kagame", "姆布古阿": "Mbugua", "阿斯特": "Aster", "梅塞雷特": "Meseret", "蒂鲁内什": "Tirunesh", "万吉鲁": "Wanjiru", "阿基尼": "Akinyi", "纳卡托": "Nakato", "阿特诺": "Atieno", "扎拉": "Zara", "默西": "Mercy", "伊吉": "Iggy", "万布伊": "Wambui", "尼亚姆布拉": "Nyambura", "阿戴": "Ade", "阿约": "Ayo", "奇波": "Chipo", "赫鲁伊": "Hirut", "梅克德斯": "Mekdes", "洛姆": "Lomé", "卡内姆": "Kanem", "基莫": "Kimo", "格布雷": "Gebre", "梅科宁": "Mekonnen", "基普罗诺": "Kiprono", "穆加贝": "Mugabe", "恩卡塔": "Nkata", "奥孔": "Okong", "瓦玛拉": "Wamala", "阿伯拉": "Abera", "德斯塔": "Desta", "海莱": "Haile", "卡伊塔": "Kaita", "基贝特": "Kibet", "姆巴加": "Mbaga", "尼雷尔": "Nyerere", "奥丁加": "Odinga"}, "turkish": {"穆斯塔法": "Mustafa", "艾哈迈德": "Ahmet", "穆罕默德": "Mehmet", "哈桑": "Hasan", "奥斯曼": "Osman", "埃姆雷": "Emre", "布拉克": "Burak", "凯末尔": "Kemal", "阿尔斯兰": "Arslan", "哈坎": "Hakan", "切廷": "Çetin", "厄梅尔": "Ömer", "塞利姆": "Selim", "伊布拉欣": "İbrahim", "叶尔丹": "Yıldan", "穆拉特": "Murat", "巴伊拉姆": "Bayram", "塔尔坎": "Tarkan", "艾谢": "Ayşe", "法特玛": "Fatma", "泽伊内普": "Zeynep", "埃利夫": "Elif", "梅尔维": "Merve", "哈蒂杰": "Hatice", "埃米内": "Emine", "居尔": "Gül", "塞维姆": "Sevim", "艾丝拉": "Esra", "德米特": "Demet", "尤尔达": "Yurda", "图芭": "Tuba", "居尔泰金": "Gültekin", "菲丽兹": "Feriha", "纳兹勒": "Nazlı", "耶尔马兹": "Yılmaz", "卡亚": "Kaya", "德米尔": "Demir", "沙欣": "Şahin", "切利克": "Çelik", "阿伊丁": "Aydın", "厄兹蒂尔克": "Öztürk", "多安": "Doğan", "科奇": "Koç", "于尔德兹": "Yıldız", "奥兹坎": "Özkan", "恰克尔": "Çakır", "科尔克马兹": "Korkmaz"}, "russian": {"伊万": "Ivan", "德米特里": "Dmitri", "谢尔盖": "Sergei", "阿列克谢": "Alexei", "米哈伊尔": "Mikhail", "尼古拉": "Nikolai", "安德烈": "Andrei", "弗拉基米尔": "Vladimir", "鲍里斯": "Boris", "尤里": "Yuri", "瓦西里": "Vasili", "彼得": "Pyotr", "亚历山大": "Alexander", "格里高利": "Grigori", "费奥多尔": "Fyodor", "帕维尔": "Pavel", "列昂尼德": "Leonid", "维克多": "Viktor", "娜塔莎": "Natasha", "奥尔加": "Olga", "伊琳娜": "Irina", "塔季扬娜": "Tatiana", "安娜斯塔西娅": "Anastasia", "叶卡捷琳娜": "Yekaterina", "玛丽亚": "Maria", "斯维特兰娜": "Svetlana", "柳德米拉": "Lyudmila", "加琳娜": "Galina", "叶莲娜": "Yelena", "瓦莲京娜": "Valentina", "尼娜": "Nina", "达里娅": "Darya", "克谢尼娅": "Ksenia", "阿克西尼娅": "Aksinya", "伊万诺夫": "Ivanov", "彼得罗夫": "Petrov", "斯米尔诺夫": "Smirnov", "波波夫": "Popov", "索科洛夫": "Sokolov", "库兹涅佐夫": "Kuznetsov", "莫罗佐夫": "Morozov", "沃尔科夫": "Volkov", "列别杰夫": "Lebedev", "科兹洛夫": "Kozlov", "诺维科夫": "Novikov", "费多罗夫": "Fyodorov", "米哈伊洛夫": "Mikhailov", "巴甫洛夫": "Pavlov", "谢苗诺夫": "Semyonov", "斯捷潘诺夫": "Stepanov"}, "british": {"约翰": "John", "威廉": "William", "托马斯": "Thomas", "詹姆斯": "James", "乔治": "George", "亨利": "Henry", "理查德": "Richard", "爱德华": "Edward", "查尔斯": "Charles", "罗伯特": "Robert", "沃尔特": "Walter", "休": "Hugh", "杰弗里": "Geoffrey", "弗雷德里克": "Frederick", "阿瑟": "Arthur", "哈里": "Harry", "奥利弗": "Oliver", "杰克": "Jack", "玛丽": "Mary", "伊丽莎白": "Elizabeth", "安妮": "Anne", "简": "Jane", "玛格丽特": "Margaret", "凯瑟琳": "Catherine", "艾丽丝": "Alice", "萨拉": "Sarah", "埃莉诺": "Eleanor", "艾米莉": "Emily", "夏洛特": "Charlotte", "艾达": "Ada", "弗洛伦斯": "Florence", "伊迪丝": "Edith", "露西": "Lucy", "格蕾丝": "Grace", "史密斯": "Smith", "琼斯": "Jones", "威廉姆斯": "Williams", "布朗": "Brown", "泰勒": "Taylor", "戴维斯": "Davies", "埃文斯": "Evans", "威尔逊": "Wilson", "约翰逊": "Johnson", "罗伯茨": "Roberts", "沃克": "Walker", "赖特": "Wright", "汤普森": "Thompson", "怀特": "White", "休斯": "Hughes", "格林": "Green", "霍尔": "Hall", "伍德": "Wood"}, "iberian": {"胡安": "Juan", "何塞": "José", "安东尼奥": "Antonio", "弗朗西斯科": "Francisco", "曼努埃尔": "Manuel", "佩德罗": "Pedro", "迭戈": "Diego", "米格尔": "Miguel", "路易斯": "Luis", "费尔南多": "Fernando", "阿隆索": "Alonso", "罗德里戈": "Rodrigo", "哈维尔": "Javier", "巴勃罗": "Pablo", "卡洛斯": "Carlos", "哈辛托": "Jacinto", "玛丽亚": "María", "卡门": "Carmen", "伊莎贝尔": "Isabel", "安娜": "Ana", "胡安娜": "Juana", "伊内斯": "Inés", "卡塔利娜": "Catalina", "露西亚": "Lucía", "特蕾莎": "Teresa", "罗莎": "Rosa", "皮拉尔": "Pilar", "多洛雷斯": "Dolores", "梅塞德斯": "Mercedes", "埃尔维拉": "Elvira", "加西亚": "García", "费尔南德斯": "Fernández", "冈萨雷斯": "González", "罗德里格斯": "Rodríguez", "洛佩斯": "López", "马丁内斯": "Martínez", "桑切斯": "Sánchez", "佩雷斯": "Pérez", "戈麦斯": "Gómez", "马丁": "Martín", "希门尼斯": "Jiménez", "鲁伊斯": "Ruiz", "埃尔南德斯": "Hernández", "迪亚斯": "Díaz", "莫雷诺": "Moreno", "阿尔瓦雷斯": "Álvarez"}, "italian": {"朱塞佩": "Giuseppe", "乔瓦尼": "Giovanni", "安东尼奥": "Antonio", "马可": "Marco", "卢卡": "Luca", "弗朗切斯科": "Francesco", "彼得罗": "Pietro", "保罗": "Paolo", "洛伦佐": "Lorenzo", "亚历山德罗": "Alessandro", "安德烈亚": "Andrea", "马泰奥": "Matteo", "朱利奥": "Giulio", "恩里科": "Enrico", "卡洛": "Carlo", "菲利波": "Filippo", "玛丽亚": "Maria", "朱莉娅": "Giulia", "索菲娅": "Sofia", "基娅拉": "Chiara", "弗朗切斯卡": "Francesca", "卢恰": "Lucia", "罗莎": "Rosa", "安娜": "Anna", "埃莱奥诺拉": "Eleonora", "比安卡": "Bianca", "卡特琳娜": "Caterina", "伊莎贝拉": "Isabella", "阿尔达": "Alda", "朱塞平娜": "Giuseppina", "罗西": "Rossi", "鲁索": "Russo", "费拉里": "Ferrari", "埃斯波西托": "Esposito", "比安奇": "Bianchi", "罗马诺": "Romano", "科伦坡": "Colombo", "里奇": "Ricci", "马里尼": "Marini", "格雷科": "Greco", "布鲁诺": "Bruno", "加洛": "Gallo", "孔蒂": "Conti", "德卢卡": "De Luca", "科斯塔": "Costa", "乔达诺": "Giordano"}, "french": {"让": "Jean", "皮埃尔": "Pierre", "路易": "Louis", "米歇尔": "Michel", "菲利普": "Philippe", "弗朗索瓦": "François", "雅克": "Jacques", "亨利": "Henri", "安德烈": "André", "勒内": "René", "纪尧姆": "Guillaume", "尼古拉": "Nicolas", "于贝尔": "Hubert", "埃蒂安": "Étienne", "朱利安": "Julien", "马蒂厄": "Mathieu", "玛丽": "Marie", "让娜": "Jeanne", "凯瑟琳": "Catherine", "伊莎贝尔": "Isabelle", "苏菲": "Sophie", "卡米耶": "Camille", "玛格丽特": "Marguerite", "路易丝": "Louise", "安托瓦内特": "Antoinette", "克莱尔": "Claire", "玛蒂尔德": "Mathilde", "朱丽叶": "Juliette", "若瑟芬": "Joséphine", "伊莲娜": "Hélène", "马丁": "Martin", "贝尔纳": "Bernard", "杜邦": "Dupont", "迪朗": "Durand", "勒菲弗": "Lefèvre", "莫罗": "Moreau", "西蒙": "Simon", "洛朗": "Laurent", "加尼耶": "Garnier", "卢梭": "Rousseau", "布朗": "Blanc", "吉拉尔": "Girard", "博纳尔": "Bonnard", "勒梅特": "Lemaître", "富尼耶": "Fournier"}, "brazil": {"若昂": "João", "若泽": "José", "安东尼奥": "Antônio", "弗朗西斯科": "Francisco", "卡洛斯": "Carlos", "保罗": "Paulo", "佩德罗": "Pedro", "卢卡斯": "Lucas", "加布里埃尔": "Gabriel", "拉斐尔": "Rafael", "马科斯": "Marcos", "路易斯": "Luiz", "费利佩": "Felipe", "蒂亚戈": "Tiago", "达尼洛": "Danilo", "马特乌斯": "Mateus", "玛丽亚": "Maria", "安娜": "Ana", "弗朗西斯卡": "Francisca", "安东尼娅": "Antônia", "阿德里亚娜": "Adriana", "朱莉安娜": "Juliana", "玛西娅": "Márcia", "费尔南达": "Fernanda", "帕特里夏": "Patrícia", "阿琳": "Aline", "卡米拉": "Camila", "布鲁娜": "Bruna", "莱蒂西亚": "Letícia", "拉丽莎": "Larissa", "席尔瓦": "Silva", "桑托斯": "Santos", "奥利维拉": "Oliveira", "苏扎": "Souza", "罗德里格斯": "Rodrigues", "费雷拉": "Ferreira", "阿尔维斯": "Alves", "佩雷拉": "Pereira", "利马": "Lima", "戈麦斯": "Gomes", "科斯塔": "Costa", "里贝罗": "Ribeiro", "马丁斯": "Martins", "卡瓦略": "Carvalho", "阿劳若": "Araújo", "梅洛": "Melo"}, "thai": {"颂猜": "Somchai", "巴颂": "Prasong", "索拉": "Sora", "阿南": "Anan", "差猜": "Chatchai", "威猜": "Wichai", "通猜": "Thongchai", "他信": "Thaksin", "班汉": "Banhan", "沙玛": "Samak", "巴育": "Prayut", "颂萨": "Somsak", "他威": "Thawi", "甘朋": "Kampon", "差瓦立": "Chawalit", "汶玛": "Boonma", "玛丽": "Mali", "素帕": "Supha", "玛莉卡": "Malika", "甘雅": "Kanya", "帕维": "Pawi", "拉妲": "Rada", "娜帕": "Napha", "素达": "Suda", "尼帕": "Nipha", "英拉": "Yingluck", "帕丽": "Pari", "婉娜": "Wanna", "素丽": "Suri", "金达": "Kinda", "萍萍": "Pingping", "西里": "Siri", "差伦": "Charoen", "本纳": "Boonna", "通普": "Thongphu", "萨瓦特": "Sawat", "甘塔": "Kanta", "西那瓦": "Shinawatra", "占西里": "Chansiri", "素旺": "Suwan", "本雅": "Bunya", "差猜旺": "Chatchaiwong", "通塔": "Thongta", "拉达纳": "Ratana", "西塔": "Sita"}, "filipino": {"何塞": "José", "胡安": "Juan", "马里亚诺": "Mariano", "安德烈斯": "Andrés", "罗德里戈": "Rodrigo", "马克": "Mark", "约翰": "John", "安东尼奥": "Antonio", "曼努埃尔": "Manuel", "拉蒙": "Ramon", "费迪南": "Ferdinand", "贝尼尼奥": "Benigno", "埃米利奥": "Emilio", "弗朗西斯科": "Francisco", "维森特": "Vicente", "阿波利纳里奥": "Apolinario", "玛丽亚": "Maria", "罗莎": "Rosa", "卡门": "Carmen", "克里斯蒂娜": "Cristina", "安娜": "Ana", "玛丽": "Mary", "科拉松": "Corazon", "格洛丽亚": "Gloria", "特蕾西塔": "Teresita", "莉萨": "Lisa", "梅": "May", "约瑟芬": "Josephine", "内妮": "Nene", "米拉": "Mila", "桑托斯": "Santos", "雷耶斯": "Reyes", "克鲁斯": "Cruz", "巴蒂斯塔": "Bautista", "奥坎波": "Ocampo", "门多萨": "Mendoza", "加西亚": "Garcia", "托雷斯": "Torres", "德拉克鲁斯": "Dela Cruz", "阿基诺": "Aquino", "马科斯": "Marcos", "拉莫斯": "Ramos", "弗洛雷斯": "Flores", "维拉": "Villa", "卡斯蒂略": "Castillo", "纳瓦罗": "Navarro"}, "southasiaMuslim": {"穆罕默德": "Muhammad", "阿里": "Ali", "艾哈迈德": "Ahmed", "伊姆兰": "Imran", "法鲁克": "Farooq", "哈米德": "Hamid", "拉希德": "Rashid", "阿卜杜勒": "Abdul", "卡里姆": "Karim", "努尔": "Noor", "扎法尔": "Zafar", "阿米尔": "Amir", "赛义德": "Syed", "伊尔凡": "Irfan", "纳维德": "Naveed", "塔里克": "Tariq", "哈桑": "Hassan", "乌斯曼": "Usman", "法蒂玛": "Fatima", "艾莎": "Ayesha", "赛玛": "Saima", "纳斯琳": "Nasreen", "拉齐娅": "Razia", "沙巴娜": "Shabana", "鲁克萨娜": "Rukhsana", "萨尔玛": "Salma", "扎希达": "Zahida", "马丽娅姆": "Maryam", "努斯拉特": "Nusrat", "塔斯林": "Tasleem", "菲尔多斯": "Firdous", "希琳": "Shirin", "纳迪娅": "Nadia", "萨迪娅": "Sadia", "汗": "Khan", "谢赫": "Sheikh", "乔杜里": "Chaudhry", "侯赛因": "Hussain", "马利克": "Malik", "拉赫曼": "Rahman", "卡齐": "Qazi", "米尔扎": "Mirza", "巴特": "Butt", "布托": "Bhutto", "伊斯兰": "Islam", "卡比尔": "Kabir", "阿夫里迪": "Afridi"}, "ocean": {"塔内": "Tane", "拉基": "Rangi", "马努": "Manu", "塔瓦": "Tawa", "特阿里基": "Te Ariki", "马伊": "Mai", "塔维": "Tawhi", "库佩": "Kupe", "赫米": "Hemi", "塔伊": "Tai", "鲁阿": "Rua", "里基": "Riki", "卡伊": "Kai", "纳陶": "Natau", "泰阿": "Tea", "劳鲁": "Lauru", "毛伊": "Maui", "佩卡": "Peka", "洛阿": "Loa", "纳里": "Nari", "科阿": "Koa", "法纳": "Fana", "塔穆": "Tamu", "库卡": "Kuka", "拉尼": "Rani", "普阿": "Pua", "凯卢阿": "Kailua", "乌阿": "Ua", "塔伊里": "Tairi", "马鲁": "Maru", "哈鲁": "Haru", "哈纳": "Hana", "奥罗": "Oro", "瓦伊": "Wai", "霍努": "Honu", "莫阿娜": "Moana", "特阿罗哈": "Te Aroha", "阿罗哈": "Aroha", "玛拉玛": "Marama", "阿塔": "Ata", "海妮": "Haini", "蕾阿": "Rea", "玛纳": "Mana", "利娅": "Lia", "莫阿": "Moa", "纳娅": "Naia", "希内": "Hine", "阿妮": "Ani", "纳尼": "Nani", "阿诺": "Ano", "奥拉": "Ora", "泰玛": "Taima", "卡拉": "Kara", "西娜": "Sina", "阿洛菲": "Alofi", "玛赫": "Mahe", "阿劳": "Arau", "帕娅": "Paia", "乌里": "Uli", "欧内": "One", "卡拉娅": "Karaia", "玛拉": "Mara", "丽妮": "Rini", "卡梅亚": "Kamea", "玛伊": "Mai", "海娅": "Haia", "莱奥": "Leo", "哈伊": "Hai", "梅莉娅": "Melia", "海拉": "Haila", "南风": "Southwind", "海鸟": "Seabird", "白浪": "Whitewave", "繁星": "Manystars", "南礁": "South Reef", "海风": "Seawind", "潮岸": "Tideshore", "海鸟湾": "Seabird Bay", "远帆": "Farsail", "椰影": "Palmshade", "星潮": "Startide", "珊瑚滩": "Coral Beach", "盐石": "Saltstone", "北湾": "North Bay", "白浪崖": "Whitewave Cliff", "双礁": "Twin Reefs", "潮歌": "Tidesong", "赤沙": "Redsand", "蓝礁": "Blue Reef", "椰叶村": "Palmleaf Village", "风洞": "Windcave", "雨涌": "Rainswell", "星港": "Starport", "晨潮": "Morningtide", "岛背": "Islandback", "礁石湾": "Reefstone Bay", "沙舟": "Sandboat", "水鸟角": "Waterbird Point", "贝壳径": "Shell Path"}};
const NL_HAN={"丁": "ding", "万": "wan", "世": "shi", "业": "ye", "东": "dong", "丰": "feng", "丹": "dan", "丽": "li", "义": "yi", "乐": "le", "乔": "qiao", "书": "shu", "于": "yu", "云": "yun", "仁": "ren", "从": "cong", "仪": "yi", "仲": "zhong", "任": "ren", "伟": "wei", "伯": "bo", "何": "he", "余": "yu", "佩": "pei", "佳": "jia", "依": "yi", "侯": "hou", "俊": "jun", "信": "xin", "修": "xiu", "倩": "qian", "允": "yun", "元": "yuan", "光": "guang", "克": "ke", "公": "gong", "兰": "lan", "兴": "xing", "军": "jun", "冠": "guan", "冬": "dong", "冯": "feng", "凡": "fan", "凯": "kai", "刘": "liu", "功": "gong", "勇": "yong", "午": "wu", "华": "hua", "博": "bo", "卢": "lu", "友": "you", "叔": "shu", "可": "ke", "叶": "ye", "司": "si", "吉": "ji", "同": "tong", "向": "xiang", "吕": "lü", "含": "han", "启": "qi", "吴": "wu", "周": "zhou", "和": "he", "哲": "zhe", "唐": "tang", "商": "shang", "善": "shan", "喜": "xi", "嘉": "jia", "国": "guo", "圆": "yuan", "坤": "kun", "夏": "xia", "奚": "xi", "如": "ru", "妍": "yan", "妤": "yu", "姗": "shan", "姚": "yao", "姜": "jiang", "姬": "ji", "娘": "niang", "娟": "juan", "娥": "e", "娴": "xian", "婉": "wan", "婕": "jie", "婧": "jing", "媛": "yuan", "子": "zi", "存": "cun", "孙": "sun", "孟": "meng", "季": "ji", "学": "xue", "宁": "ning", "宇": "yu", "守": "shou", "安": "an", "宋": "song", "宏": "hong", "宗": "zong", "定": "ding", "宜": "yi", "宝": "bao", "实": "shi", "家": "jia", "容": "rong", "宽": "kuan", "富": "fu", "寿": "shou", "小": "xiao", "尹": "yin", "山": "shan", "岚": "lan", "峰": "feng", "崇": "chong", "崔": "cui", "川": "chuan", "巧": "qiao", "帆": "fan", "希": "xi", "常": "chang", "平": "ping", "庆": "qing", "康": "kang", "廖": "liao", "延": "yan", "建": "jian", "张": "zhang", "强": "qiang", "彤": "tong", "彦": "yan", "彬": "bin", "彭": "peng", "徐": "xu", "德": "de", "心": "xin", "志": "zhi", "怀": "huai", "思": "si", "怡": "yi", "恒": "heng", "悦": "yue", "惟": "wei", "惠": "hui", "意": "yi", "慕": "mu", "慧": "hui", "戎": "rong", "成": "cheng", "戴": "dai", "承": "cheng", "振": "zhen", "敏": "min", "敖": "ao", "敬": "jing", "文": "wen", "新": "xin", "方": "fang", "施": "shi", "旭": "xu", "昊": "hao", "昌": "chang", "明": "ming", "易": "yi", "昕": "xin", "星": "xing", "映": "ying", "春": "chun", "昭": "zhao", "昱": "yu", "昶": "chang", "显": "xian", "晓": "xiao", "晨": "chen", "景": "jing", "晴": "qing", "曹": "cao", "曼": "man", "曾": "zeng", "月": "yue", "有": "you", "朔": "shuo", "望": "wang", "朱": "zhu", "李": "li", "杏": "xing", "杜": "du", "杨": "yang", "杰": "jie", "松": "song", "林": "lin", "果": "guo", "柏": "bai", "柔": "rou", "柳": "liu", "栋": "dong", "桂": "gui", "桃": "tao", "桐": "tong", "桑": "sang", "梁": "liang", "梅": "mei", "梓": "zi", "梦": "meng", "欣": "xin", "欧": "ou", "歆": "xin", "正": "zheng", "武": "wu", "民": "min", "永": "yong", "汪": "wang", "沈": "shen", "沐": "mu", "泉": "quan", "泰": "tai", "泽": "ze", "洁": "jie", "洋": "yang", "济": "ji", "浩": "hao", "海": "hai", "涵": "han", "淇": "qi", "淑": "shu", "深": "shen", "清": "qing", "满": "man", "潘": "pan", "炎": "yan", "然": "ran", "燕": "yan", "牧": "mu", "玉": "yu", "王": "wang", "玲": "ling", "珊": "shan", "珍": "zhen", "珠": "zhu", "琦": "qi", "琪": "qi", "琳": "lin", "琴": "qin", "瑜": "yu", "瑞": "rui", "瑶": "yao", "瑾": "jin", "田": "tian", "白": "bai", "皓": "hao", "直": "zhi", "石": "shi", "碧": "bi", "磊": "lei", "礼": "li", "祥": "xiang", "福": "fu", "禾": "he", "秀": "xiu", "秋": "qiu", "秦": "qin", "程": "cheng", "稷": "ji", "立": "li", "章": "zhang", "竹": "zhu", "笑": "xiao", "简": "jian", "素": "su", "紫": "zi", "红": "hong", "绣": "xiu", "继": "ji", "绫": "ling", "绮": "qi", "维": "wei", "罗": "luo", "羽": "yu", "翠": "cui", "胡": "hu", "腾": "teng", "舒": "shu", "航": "hang", "良": "liang", "芝": "zhi", "芬": "fen", "芮": "rui", "芳": "fang", "芷": "zhi", "芸": "yun", "苍": "cang", "苏": "su", "若": "ruo", "英": "ying", "茂": "mao", "范": "fan", "茵": "yin", "茹": "ru", "荣": "rong", "荷": "he", "莲": "lian", "菊": "ju", "菱": "ling", "菲": "fei", "萌": "meng", "萍": "ping", "萧": "xiao", "萱": "xuan", "董": "dong", "蒋": "jiang", "蓉": "rong", "蔡": "cai", "蕊": "rui", "蕙": "hui", "薇": "wei", "行": "xing", "袁": "yuan", "言": "yan", "让": "rang", "许": "xu", "诗": "shi", "语": "yu", "谢": "xie", "谦": "qian", "谭": "tan", "谷": "gu", "贤": "xian", "贺": "he", "贾": "jia", "赖": "lai", "赵": "zhao", "超": "chao", "轩": "xuan", "载": "zai", "辉": "hui", "辛": "xin", "辰": "chen", "达": "da", "远": "yuan", "遂": "sui", "道": "dao", "邓": "deng", "邢": "xing", "邱": "qiu", "邵": "shao", "郑": "zheng", "郭": "guo", "采": "cai", "金": "jin", "钰": "yu", "钱": "qian", "铭": "ming", "银": "yin", "锦": "jin", "阳": "yang", "阿": "a", "陆": "lu", "陈": "chen", "雅": "ya", "雨": "yu", "雪": "xue", "雯": "wen", "霞": "xia", "青": "qing", "静": "jing", "韦": "wei", "韩": "han", "韵": "yun", "颖": "ying", "颜": "yan", "香": "xiang", "马": "ma", "骧": "xiang", "高": "gao", "魏": "wei", "黄": "huang", "黛": "dai", "齐": "qi", "龄": "ling", "龚": "gong"};
const NL_LOCAL={"ko": {"korea": {"敏洙": "민수", "在贤": "재현", "成浩": "성호", "东旭": "동욱", "俊浩": "준호", "志勋": "지훈", "永植": "영식", "相宇": "상우", "炳哲": "병철", "光洙": "광수", "正浩": "정호", "泰民": "태민", "贤宇": "현우", "石甫": "석보", "大成": "대성", "德守": "덕수", "斗植": "두식", "万石": "만석", "甲石": "갑석", "顺吉": "순길", "成万": "성만", "奉吉": "봉길", "敏俊": "민준", "道允": "도윤", "时宇": "시우", "俊瑞": "준서", "夏俊": "하준", "宇振": "우진", "在民": "재민", "承宪": "승헌", "东建": "동건", "贤俊": "현준", "智恩": "지은", "秀珍": "수진", "敏静": "민정", "惠英": "혜영", "善美": "선미", "恩惠": "은혜", "玉顺": "옥순", "英淑": "영숙", "美京": "미경", "贞淑": "정숙", "恩珠": "은주", "瑞妍": "서연", "智媛": "지원", "恩智": "은지", "顺伊": "순이", "粉伊": "분이", "末顺": "말순", "福姬": "복희", "秀妍": "수연", "河恩": "하은", "智友": "지우", "瑞允": "서윤", "夏恩": "하은", "允瑞": "윤서", "多恩": "다은", "彩媛": "채원", "明淑": "명숙", "贞子": "정자", "顺任": "순임", "英姬": "영희", "金": "김", "李": "이", "朴": "박", "崔": "최", "郑": "정", "姜": "강", "赵": "조", "尹": "윤", "张": "장", "林": "임", "韩": "한", "吴": "오", "徐": "서", "申": "신", "权": "권", "黄": "황", "安": "안", "宋": "송", "柳": "류", "洪": "홍", "全": "전", "高": "고", "文": "문", "梁": "양", "孙": "손", "裴": "배", "白": "백", "许": "허", "南": "남", "卢": "노"}}, "ru": {"russian": {"伊万": "Иван", "德米特里": "Дмитрий", "谢尔盖": "Сергей", "阿列克谢": "Алексей", "米哈伊尔": "Михаил", "尼古拉": "Николай", "安德烈": "Андрей", "弗拉基米尔": "Владимир", "鲍里斯": "Борис", "尤里": "Юрий", "瓦西里": "Василий", "彼得": "Пётр", "亚历山大": "Александр", "格里高利": "Григорий", "费奥多尔": "Фёдор", "帕维尔": "Павел", "列昂尼德": "Леонид", "维克多": "Виктор", "娜塔莎": "Наташа", "奥尔加": "Ольга", "伊琳娜": "Ирина", "塔季扬娜": "Татьяна", "安娜斯塔西娅": "Анастасия", "叶卡捷琳娜": "Екатерина", "玛丽亚": "Мария", "斯维特兰娜": "Светлана", "柳德米拉": "Людмила", "加琳娜": "Галина", "叶莲娜": "Елена", "瓦莲京娜": "Валентина", "尼娜": "Нина", "达里娅": "Дарья", "克谢尼娅": "Ксения", "阿克西尼娅": "Аксинья", "伊万诺夫": "Иванов", "彼得罗夫": "Петров", "斯米尔诺夫": "Смирнов", "波波夫": "Попов", "索科洛夫": "Соколов", "库兹涅佐夫": "Кузнецов", "莫罗佐夫": "Морозов", "沃尔科夫": "Волков", "列别杰夫": "Лебедев", "科兹洛夫": "Козлов", "诺维科夫": "Новиков", "费多罗夫": "Фёдоров", "米哈伊洛夫": "Михайлов", "巴甫洛夫": "Павлов", "谢苗诺夫": "Семёнов", "斯捷潘诺夫": "Степанов"}}, "th": {"thai": {"颂猜": "สมชาย", "巴颂": "ประสงค์", "索拉": "โสภณ", "阿南": "อนันต์", "差猜": "ชาติชาย", "威猜": "วิชัย", "通猜": "ทองชัย", "他信": "ทักษิณ", "班汉": "บรรหาร", "沙玛": "สมัคร", "巴育": "ประยุทธ์", "颂萨": "สมศักดิ์", "他威": "ทวี", "甘朋": "กำพล", "差瓦立": "ชวลิต", "汶玛": "บุญมา", "玛丽": "มาลี", "素帕": "สุภา", "玛莉卡": "มัลลิกา", "甘雅": "กันยา", "帕维": "ปวีณ์", "拉妲": "รัดดา", "娜帕": "นภา", "素达": "สุดา", "尼帕": "นิภา", "英拉": "ยิ่งลักษณ์", "帕丽": "ปาริชาติ", "婉娜": "วรรณา", "素丽": "สุรีย์", "金达": "จินดา", "萍萍": "ผ่องพรรณ", "西里": "ศิริ", "差伦": "เจริญ", "本纳": "บุญนาค", "通普": "ทองพูน", "萨瓦特": "สวัสดิ์", "甘塔": "กานดา", "西那瓦": "ชินวัตร", "占西里": "จันทร์ศิริ", "素旺": "สุวรรณ", "本雅": "บุญญา", "差猜旺": "ชัยวงศ์", "通塔": "ทองทา", "拉达纳": "รัตนา", "西塔": "ศรีทา"}}, "hi": {"india": {"阿南达": "आनंद", "拉维": "रवि", "戈帕尔": "गोपाल", "南达": "नंदा", "阿迪蒂亚": "आदित्य", "维贾亚": "विजय", "苏达尔山": "सुदर्शन", "德瓦": "देव", "马达夫": "माधव", "维什努": "विष्णु", "阿肖克": "अशोक", "维克拉姆": "विक्रम", "钱德拉": "चंद्र", "帕万": "पवन", "阿尔琼": "अर्जुन", "卡兰": "करण", "拉詹": "राजन", "苏里亚": "सूर्य", "拉梅什": "रमेश", "马赫什": "महेश", "克里希纳": "कृष्ण", "维奈": "विनय", "贾亚": "जय", "巴斯卡尔": "भास्कर", "拉古": "रघु", "莫汉": "मोहन", "卡皮尔": "कपिल", "纳文": "नवीन", "尼拉杰": "नीरज", "桑贾伊": "संजय", "拉凯什": "राकेश", "巴拉特": "भरत", "萨钦": "सचिन", "西达尔特": "सिद्धार्थ", "普拉卡什": "प्रकाश", "希夫": "शिव", "纳拉扬": "नारायण", "格文德": "गोविंद", "达摩达尔": "दामोदर", "帕塔布": "प्रताप", "米拉": "मीरा", "乌玛": "उमा", "卡维塔": "कविता", "卡玛拉": "कमला", "拉塔": "लता", "高丽": "गौरी", "西塔": "सीता", "玛拉": "माला", "帕德玛": "पद्मा", "沙萝迦": "सरोजा", "萨维特丽": "सावित्री", "阿努帕玛": "अनुपमा", "迪帕": "दीपा", "吉塔": "गीता", "塔拉": "तारा", "安贾莉": "अंजलि", "妮莎": "निशा", "罗希妮": "रोहिणी", "苏妮塔": "सुनीता", "阿尔蒂": "आरती", "帕尔瓦蒂": "पार्वती", "迦耶特丽": "गायत्री", "拉迪卡": "राधिका", "拉丽塔": "ललिता", "乌莎": "उषा", "雷努卡": "रेणुका", "萨罗贾": "सरोजा", "拉克希米": "लक्ष्मी", "尼鲁帕玛": "निरुपमा", "卡吉尔": "काजल", "纳莉妮": "नलिनी", "桑吉塔": "संगीता", "普莉娅": "प्रिया", "科马尔": "कोमल", "马杜": "मधु", "蒂普蒂": "तृप्ति", "普娜姆": "पूनम", "希玛": "हेमा", "沙希": "शशि", "阿帕尔娜": "अपर्णा", "达塔": "दत्ता", "森": "सेन", "达斯": "दास", "拉奥": "राव", "古普塔": "गुप्ता", "库马尔": "कुमार", "夏尔马": "शर्मा", "辛格": "सिंह", "普拉萨德": "प्रसाद", "班纳吉": "बनर्जी", "穆克吉": "मुखर्जी", "查特吉": "चटर्जी", "博斯": "बोस", "罗伊": "रॉय", "戈什": "घोष", "乔杜里": "चौधरी", "德赛": "देसाई", "帕特尔": "पटेल", "梅塔": "मेहता", "沙阿": "शाह", "乔希": "जोशी", "奈尔": "नायर", "雷迪": "रेड्डी", "拉纳": "राणा", "萨克塞纳": "सक्सेना", "提瓦里": "तिवारी", "潘迪": "पांडे", "特里帕蒂": "त्रिपाठी", "萨哈": "साहा", "瓦尔马": "वर्मा", "阿加瓦尔": "अग्रवाल", "索尼": "सोनी", "达万": "धवन", "杜贝": "दुबे", "帕尔": "पाल", "巴特": "भट्ट", "比斯瓦斯": "बिस्वास", "巴苏": "बसु", "米什拉": "मिश्रा"}}, "ar": {"west": {"哈桑": "حسن", "奥马尔": "عمر", "优素福": "يوسف", "伊斯梅尔": "إسماعيل", "哈立德": "خالد", "阿里": "علي", "萨利姆": "سليم", "易卜拉欣": "إبراهيم", "穆萨": "موسى", "卡里姆": "كريم", "艾哈迈德": "أحمد", "阿卜杜拉": "عبد الله", "萨义德": "سعيد", "法伊萨尔": "فيصل", "阿卜杜勒拉赫曼": "عبد الرحمن", "哈姆扎": "حمزة", "奥斯曼": "عثمان", "萨巴赫": "صباح", "巴希尔": "بشير", "祖海尔": "زهير", "纳比勒": "نبيل", "马哈茂德": "محمود", "哈立姆": "حليم", "哈鲁恩": "هارون", "尤尼斯": "يونس", "扎卡里亚": "زكريا", "萨米尔": "سمير", "瓦利德": "وليد", "纳赛尔": "ناصر", "哈比卜": "حبيب", "贾比尔": "جابر", "阿巴斯": "عباس", "哈基姆": "حكيم", "马万": "مروان", "拉希德": "رشيد", "优努斯": "يونس", "塔里克": "طارق", "伊德里斯": "إدريس", "卡西姆": "قاسم", "法蒂玛": "فاطمة", "莱拉": "ليلى", "玛丽亚姆": "مريم", "扎伊娜布": "زينب", "阿伊莎": "عائشة", "阿米娜": "أمينة", "萨尔玛": "سلمى", "雅斯敏": "ياسمين", "纳迪娅": "نادية", "哈迪贾": "خديجة", "拉妮娅": "رانيا", "丽姆": "ريم", "努尔": "نور", "萨娜": "سناء", "马纳尔": "منال", "萨菲娅": "صفية", "玛莉卡": "مليكة", "阿米拉": "أميرة", "萨米拉": "سميرة", "拉希达": "راشدة", "瑞玛": "ريما", "哈比芭": "حبيبة", "海法": "هيفاء", "穆妮拉": "منيرة", "阿迪莱": "عديلة", "丽玛": "ريما", "萨哈尔": "سحر", "赫巴": "هبة", "达莉娅": "داليا", "拉赫玛": "رحمة", "娜瓦尔": "نوال", "扎赫拉": "زهراء", "拉蒂法": "لطيفة", "拉玛": "راما", "哈拉": "هالة", "娜吉娅": "ناجية", "苏阿德": "سعاد", "芭丝玛": "بسمة", "本": "بن", "赛义德": "سيد", "法里德": "فريد", "祖贝尔": "الزبير", "雅各布": "يعقوب", "阿明": "أمين", "苏莱曼": "سليمان", "阿萨德": "أسد", "马赫迪": "مهدي", "亚辛": "ياسين", "拉曼": "رحمن", "哈菲兹": "حافظ", "宾特": "بنت", "本·哈桑": "بن حسن", "本·优素福": "بن يوسف", "本·穆萨": "بن موسى", "本·萨利姆": "بن سليم"}}};
const NL_EARLY=[["阿/纳/伊/乌/桑/塔/洛/哈/米/卡/安/苏/达/库/图/巴/玛/多/亚/帕/格/布/诺/拉/努/奥/雅/兰/姆/凯/尤/吉/蒙/陶/扎/古", "A/Na/I/U/San/Ta/Lo/Ha/Mi/Ka/An/Su/Da/Ku/Tu/Ba/Ma/Do/Ya/Pa/Ge/Bu/No/Ra/Nu/O/Ya/Ran/Um/Kai/Yu/Ki/Mon/Tao/Za/Gu"], ["卡/鲁/塔/安/罗/努/姆/克/瓦/蒙/勒/托/奎/坦/昆/都/凯/图/格/科/森/木/克安/罗克/库达/西/纳/达/穆/拉", "ka/ru/ta/an/ro/nu/m/k/wa/mon/le/to/kwe/tan/kun/du/kai/tu/g/ko/sen/mu/kan/rok/kuda/si/na/da/mu/ra"], ["伊/娜/乌/阿/艾/米/苏/塔/玛/拉/妮/露/达/茉/安/卡/雅/丽/夏/尤/莉/娅/莎/洛/梅/茵/珂/琪/希/萨/芙/爱", "I/Na/U/A/Ai/Mi/Su/Ta/Ma/La/Ni/Lu/Da/Mo/An/Ka/Ya/Li/Sha/Yu/Li/Ya/Sa/Lo/Me/In/Ko/Ki/Hi/Sa/Fu/Ai"], ["拉/娜/玛/沙/纳/卡/安/娅/露/莉/露亚/琪/莎/琳/尼/希/妮/雅/妲/阿/娅拉/兰/米/雅娜/拉米/薇/西/达/伊娜/夏", "la/na/ma/sha/na/ka/an/ya/lu/li/lua/ki/sa/lin/ni/shi/ni/ya/da/a/yala/lan/mi/yana/lami/wi/si/da/ina/sha"], ["赤/白/青/灰/远/冷/暖/斜/浅/深/薄/晚/晨/长/矮/静/南/北/东/西/野/初/细/旧/新", "Red/White/Blue/Grey/Far/Cold/Warm/Slant/Shallow/Deep/Thin/Late/Dawn/Long/Low/Still/South/North/East/West/Wild/First/Fine/Old/New"], ["石/风/雨/溪/羽/砂/雾/星/原/松/枝/崖/坡/湾/鹭/雀/浪/谷/岸/云/火/林", "stone/wind/rain/creek/feather/sand/mist/star/field/pine/branch/cliff/slope/bay/heron/finch/wave/vale/shore/cloud/fire/wood"]];
const NAME_LATIN=new Map();
const NL_COMBO=(()=>{
  const m=new Map(),sp=s=>s.split('/');
  const add=(A,B)=>{const [za,la]=A.map(sp),[zb,lb]=B.map(sp);za.forEach((a,i)=>zb.forEach((b,j)=>{if(a!==b&&!m.has(a+b))m.set(a+b,la[i]+lb[j]);}));};
  add(NL_EARLY[0],NL_EARLY[1]);add(NL_EARLY[2],NL_EARLY[3]);add(NL_EARLY[4],NL_EARLY[5]);
  return m;
})();
const nlCap=s=>s[0].toUpperCase()+s.slice(1);
function nlPinyin(s){
  let out='';
  for(const ch of s){const p=NL_HAN[ch];if(!p)return null;out+=(out&&/^[aeo]/.test(p)?"'":'')+p;}
  return out?nlCap(out):null;
}
function nlPart(part,key){
  const own=NL_TOK[key];
  if(own&&own[part])return own[part];
  if(NL_COMBO.has(part))return NL_COMBO.get(part);
  if(part==='本')return 'ibn';
  if(part==='宾特')return 'bint';
  if(part.endsWith('娃')){const base=own?.[part.slice(0,-1)+'夫'];if(base)return base+'a';}
  for(const k in NL_TOK)if(NL_TOK[k][part])return NL_TOK[k][part];
  return nlPinyin(part);
}
function nlFamily(s,key){
  let best='';
  for(const f of NAME_POOLS[key]?.[2]??[])if(f.length>best.length&&f.length<s.length&&s.startsWith(f))best=f;
  return best;
}
function latinName(zh,key,look=nlPart,join=' '){
  if(zh.includes('·')){
    const raw=zh.split('·'),own=NL_TOK[key]??{},parts=[];
    for(let i=0;i<raw.length;i++){
      const two=raw[i]+'·'+raw[i+1];
      const dual=i+1<raw.length&&own[two]?(look===nlPart?own[two]:look(two,key)??own[two]):null;if(dual){parts.push(dual);i++;}else parts.push(look(raw[i],key));
    }
    return parts.every(Boolean)?parts.join(join):null;
  }
  if(key.startsWith('china')){const f=nlFamily(zh,key)||zh[0],a=nlPinyin(f),b=nlPinyin(zh.slice(f.length));return a&&b?a+' '+b:nlPinyin(zh);}
  const f=nlFamily(zh,key);
  if(f){const a=look(f,key),b=look(zh.slice(f.length),key);if(a&&b)return a+join+b;}
  return look(zh,key);
}
const NAME_KEY=new Map();
function registerLatinName(zh,key){
  if(!NAME_LATIN.has(zh)){const latin=latinName(zh,key);if(latin){NAME_LATIN.set(zh,latin);NAME_KEY.set(zh,key);}}
  return zh;
}
// players see people from their own country in their own script: kanji in Japanese, Hangul in Korean, Cyrillic in Russian
const NAME_LOCAL_CACHE=new Map();
function localName(zh,lang){
  const key=NAME_KEY.get(zh);if(!key)return null;
  if(lang==='ja'&&/^(china|korea|japan)/.test(key)){const n=toHant(zh);return key==='japan'?n.replace(/阿(?!部)/g,'お').replace(/·/g,'・'):n;}
  const own=NL_LOCAL[lang]?.[key];if(!own)return null;
  const id=lang+'|'+zh;if(NAME_LOCAL_CACHE.has(id))return NAME_LOCAL_CACHE.get(id);
  const look=(part,k)=>own[part]??(part.endsWith('娃')&&own[part.slice(0,-1)+'夫']?own[part.slice(0,-1)+'夫']+'а':null);
  const out=latinName(zh,key,look,lang==='ko'?'':' ');
  NAME_LOCAL_CACHE.set(id,out);return out;
}

/* Historical static datasets loaded from /data-historical.js */
const {
  HISTORICAL_ROWS_ALL,
  RETIRED_HISTORICAL_IDS,
  HISTORICAL_FAME_ORDER_ALL,
  HISTORICAL_OCCUPATION_NAMES,
  HISTORICAL_OCCUPATION_CODES_ALL,
  HISTORICAL_PROFILES,
  HISTORICAL_EDITORIAL_TALENTS,
} = globalThis.__GAME_DATA__;
const HISTORICAL_OCCUPATIONS=new Map(HISTORICAL_ROWS_ALL.map((row,i)=>[row[0],HISTORICAL_OCCUPATION_NAMES[HISTORICAL_OCCUPATION_CODES_ALL[i]]]));

'use strict';
const TOTAL = 100_000_000_000;
const TOTAL_BIG = BigInt(TOTAL);
const number = n => n.toLocaleString('zh-CN');
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const tokens = value => value.split('/');
const randomFor = (id, salt = 0) => {
  const mix = seed => {
    let x = Math.imul(seed ^ (seed >>> 16), 0x21f0aaad);
    x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
    return x ^ (x >>> 15);
  };
  const high = Math.floor(id / 4294967296);
  let a=mix((id|0)^salt), b=mix(high^salt^0x85ebca6b);
  let c=mix((id|0)^0x9e3779b9), d=mix(high^0x6d2b79f5);
  return () => {
    const value=(a+b+d)|0;
    d=(d+1)|0;
    a=b^(b>>>9);
    b=(c+(c<<3))|0;
    c=(((c<<21)|(c>>>11))+value)|0;
    return (value>>>0)/4294967296;
  };
};
const HISTORICAL_BONUS=99;
const PRESENT_MONTH=2026*12+10;
const HISTORICAL_CATEGORIES=['科学家','哲学家','国家或政府首脑','将领','大臣','宗教人物','其他历史名人'];
// Only people whose whole life is known: the living are left out.
const CHIANG_ID=88202537867;
const BUFFETT_ID=100_000_000_001;
const supportedPersonId=id=>id===BUFFETT_ID||(id>=1&&id<=TOTAL);
const HISTORICAL_ROWS=HISTORICAL_ROWS_ALL.filter(row=>row[7]!==null);
HISTORICAL_ROWS.push([88202537867,"蒋介石",3,"统帅",22653,10,31,23703,4,"中国","东亚","CN",0,0,"Q16574",[[214,637,4],[203,873,4],[190,18427,3],[211,53681,3],[215,2137486,2],[217,3864219,2],[86,103728451,1],[78,257913682,1]],"Chiang Kai-shek",65,42]);
HISTORICAL_OCCUPATIONS.set(CHIANG_ID,'MILITARY PERSONNEL');
HISTORICAL_ROWS.push([BUFFETT_ID,"沃伦·巴菲特",6,"投资家",23167,8,30,24323,12,"美国","美洲","US",0,0,"Q47213",[],"Warren Buffett",52,75,1]);
HISTORICAL_OCCUPATIONS.set(BUFFETT_ID,'BUSINESSPERSON');
const HISTORICAL_OCCUPATION_CODES=HISTORICAL_OCCUPATION_CODES_ALL.filter((_,i)=>HISTORICAL_ROWS_ALL[i][7]!==null);
const HISTORICAL_FAME_ORDER=HISTORICAL_FAME_ORDER_ALL.filter(id=>HISTORICAL_ROWS.some(row=>row[0]===id));
HISTORICAL_FAME_ORDER.push(CHIANG_ID);
const historicalById=new Map(HISTORICAL_ROWS.map(row=>[row[0],row]));
const retiredHistoricalIds=new Set(RETIRED_HISTORICAL_IDS);
const DRAW_WEIGHT=TOTAL+HISTORICAL_BONUS*HISTORICAL_ROWS.length;
function idForTicket(ticket){
  if(ticket<TOTAL)return ticket+1;
  return HISTORICAL_ROWS[Math.floor((ticket-TOTAL)/HISTORICAL_BONUS)][0];
}
function drawId(){
  const sample = new Uint32Array(2);
  const space = 2 ** 53;
  const limit = space - space % DRAW_WEIGHT;
  let id;
  do {
    let raw;
    do {
      crypto.getRandomValues(sample);
      raw = (sample[0] & 0x1fffff) * 4294967296 + sample[1];
    } while(raw >= limit);
    id=idForTicket(raw % DRAW_WEIGHT);
  } while(retiredHistoricalIds.has(id));
  return id;
}
const pick = (items, rng) => items[Math.floor(rng()*items.length)];
function weighted(items, rng){
  let value = rng() * items.reduce((sum, item) => sum + item[0], 0);
  for(const [weight, item] of items){
    if((value -= weight) < 0) return item;
  }
  return items.at(-1)[1];
}
const RARITIES = [
  {key:'N', threshold:TOTAL, label:'常见', rank:'常见分布', short:'普通'},
  {key:'R', threshold:1_000_000_000, label:'稀有', rank:'前100分之一', short:'前百分之一'},
  {key:'SR', threshold:10_000_000, label:'超稀有', rank:'前10000分之一', short:'前万分之一'},
  {key:'SSR', threshold:100_000, label:'极稀有', rank:'前1000000分之一', short:'前百万分之一'},
  {key:'UR', threshold:1_000, label:'至臻', rank:'前100000000分之一', short:'前亿分之一'},
];
// Card score from X, the geometric mean of the card's ranks: six attributes, lifespan (when known) and every R-or-better talent.
// Averaging in log space lets one outstanding rank make up for an ordinary one. Lower X is better.
const SCORE_A=3415230401.7532887,SCORE_Q=0.632747328071192,SCORE_B=SCORE_A*SCORE_Q;
const TIER_X=[Infinity,SCORE_A,SCORE_A*SCORE_Q**2,SCORE_A*SCORE_Q**4,SCORE_A*SCORE_Q**6];
const CARD_SCORE_THRESHOLDS=[0,100,120,140,160];
const lifeRankCache=new Map();
function lifeRank(months){
  if(!lifeRankCache.has(months))lifeRankCache.set(months,1+lifespanSurvival(months)*TOTAL);
  return lifeRankCache.get(months);
}
function cardX(attributes,tags,life,historical=false){
  let sum=0,count=0;
  for(const item of attributes){sum+=Math.log(item.scoreRank??item.rank);count++;}
  if(!historical&&life!==null&&life!==undefined){sum+=Math.log(lifeRank(life));count++;} // famous people: lifespan left out
  for(const tag of tags)if(tag.tier>=1){sum+=Math.log(tag.rank);count++;}
  return Math.exp(sum/count);
}
// Below the R line: share of ordinary draws whose X is larger (worse), as a percent; N_SCORE_X[s-1] is the X with s% of draws above it.
const N_SCORE_X=[66683898974,61448702458,57800361499,54844061924,52274890907,49946018858,47808022551,45770543144,43876621736,42080068673,40435216524,38920721356,37562504717,36324010145,35199444880,34191673115,33261581275,32400622958,31591105148,30833623083,30116973003,29433519546,28777203135,28150527446,27543249165,26963634783,26396400957,25856208165,25327242206,24812542517,24314760769,23829462221,23358472783,22902856489,22455409131,22020963972,21600954037,21191235083,20793412606,20402116403,20022835635,19653919206,19294175942,18945609291,18604016387,18271605255,17945989195,17627726231,17313159162,17007077081,16707804427,16409035425,16117743142,15826285544,15544277273,15263361417,14986692827,14715447878,14449224600,14184312816,13922562140,13667131766,13412063652,13160214874,12910755897,12665011812,12418470012,12174898257,11934171787,11696835548,11460171338,11224361983,10990379318,10757394230,10521876467,10289172455,10057106938,9825765016,9589988843,9356406685,9123689147,8887647895,8649671883,8410823949,8169621857,7924347329,7676217134,7420910167,7161396276,6895249810,6622495362,6336295009,6037428794,5722903550,5381852887,5011164566,4592747772,4088889539];
function scoreForX(x){
  // 10 points per order of magnitude above the R line, like the attributes: each rarity spans 20.
  if(x<=SCORE_A)return Math.floor(100+10*Math.log(x/SCORE_A)/Math.log(SCORE_Q)+1e-9);
  let score=0;
  while(score<98&&score<N_SCORE_X.length&&x<N_SCORE_X[score])score++;
  return score;
}
const tierForX=x=>TIER_X.findLastIndex(limit=>x<=limit);
function cardScore(attributes,tags,life){return scoreForX(cardX(attributes,tags,life));}
const cardTier=score=>CARD_SCORE_THRESHOLDS.findLastIndex(threshold=>score>=threshold);
// Whole-year lifetime bands, separate from the rank of an attribute or ability.
function lifespanTier(months){
  if(months===null)return 0;
  return [94,115,120,122].filter(years=>months>=years*12).length;
}
const ATTRIBUTES=['体质','智力','幸福','名气','相貌','运气'].map((name,i)=>{
  const rng=randomFor(18769+i*821,0x6b55193d);
  let multiplier=2*Math.floor(rng()*(TOTAL/2))+1;
  if(multiplier%5===0)multiplier+=2;
  return {name,multiplier:BigInt(multiplier),offset:BigInt(Math.floor(rng()*TOTAL))};
});
const naturalRankAt=(attribute,index)=>Number((attribute.multiplier*index+attribute.offset)%TOTAL_BIG)+1;
/* Gifted people: fixed blocks of the population are born SR, SSR or (rarely) UR. A gifted person keeps every natural rank
   except a few standout ones, which is what lifts the whole card into that rarity. Who is gifted, and how, is fixed by the id. */
const GIFT_MULT=2654435761n,GIFT_OFFSET=7919n;
// tier, first slot, count. The last block puts back the UR places famous people gave up when their rarity came to follow merit.
const GIFT_BLOCKS=[[4,0,2000],[3,2000,300000],[2,302000,20000000],[1,20302000,200000000],[4,220302000,1892]];
// a slot of the given tier, u in [0,1) spread over every block of that tier
function giftSlotAt(tier,u){const blocks=GIFT_BLOCKS.filter(([t])=>t===tier),total=blocks.reduce((s,b)=>s+b[2],0);let k=Math.floor(u*total);for(const [,first,count] of blocks){if(k<count)return first+k;k-=count;}return blocks[0][1];}
const giftSlot=index=>Number((GIFT_MULT*index+GIFT_OFFSET)%TOTAL_BIG);
function giftTierOf(index){const k=giftSlot(index);for(const [tier,first,count] of GIFT_BLOCKS)if(k>=first&&k<first+count)return tier;return 0;}
let giftIndex=-1n,giftOverrides=null;
const giftResolved=new Map();
function giftCandidates(){
  if(!giftCandidates.list){
    ATTRIBUTES.forEach((a,i)=>{a._g=i;});ABILITIES.forEach((a,i)=>{a._g=100+i;});
    giftCandidates.list={attrs:[0,1,2,4,5].map(i=>ATTRIBUTES[i]),talents:ABILITIES.filter(a=>!a.minAge)};
  }
  return giftCandidates.list;
}
// Match V8 15.6 for old card IDs. Shortcut: two runs at most, revisit if the talent pool exceeds 126 entries.
function giftShuffle(items,random){
  const values=items.slice(),length=values.length;
  if(length<2)return values;
  const less=()=>random()<.5;
  const insert=(start,next,end)=>{
    for(;next<end;next++){
      let left=start,right=next;
      while(left<right){
        const middle=(left+right)>>1;
        if(less())right=middle;else left=middle+1;
      }
      const item=values[next];
      values.copyWithin(left+1,left,next);
      values[left]=item;
    }
  };
  if(length<16){
    // V8 uses linear insertion for this pool after the old comparator warms up.
    for(let next=1;next<length;next++){
      const item=values[next];
      let position=next;
      while(position>0&&less()){
        values[position]=values[position-1];
        position--;
      }
      values[position]=item;
    }
    return values;
  }
  const run=(start,end)=>{
    if(start+1===end)return end;
    const descending=less();
    let next=start+2;
    while(next<end&&less()===descending)next++;
    if(descending)values.splice(start,next-start,...values.slice(start,next).reverse());
    const stop=Math.min(end,Math.max(next,start+(length<64?length:length>>1)));
    insert(start,next,stop);
    return stop;
  };
  const middle=run(0,length);
  if(middle===length)return values;
  run(middle,length);

  // The comparisons ignore the items, so reproduce only the search distances and signs.
  const scan=(size,negative,backward=false)=>{
    if(less()!==negative)return 0;
    let left=1,right=1;
    while(right<size&&less()===negative){left=right+1;right=2*right+1;}
    right=Math.min(size,right);
    while(left<right){
      const step=left+((right-left-Number(backward))>>1);
      if(less()===negative)left=step+1;else right=step;
    }
    return left;
  };
  const start=scan(middle,false);
  if(start===middle)return values;
  const end=length-scan(length-middle,false,true);
  if(end===middle)return values;
  const forward=middle-start<=end-middle;
  const a=values.slice(start,middle),b=values.slice(middle,end);
  const first=forward?a:b.reverse(),second=forward?b:a.reverse(),merged=[];
  let i=0,j=0,minGallop=7;
  const takeFirst=count=>{while(count--)merged.push(first[i++]);};
  const takeSecond=count=>{while(count--)merged.push(second[j++]);};
  const canMerge=()=>i<first.length-1&&j<second.length;
  const gallopFirst=()=>{const count=scan(first.length-i,false,!forward);takeFirst(count);return count;};
  const gallopSecond=()=>{const count=scan(second.length-j,true,!forward);takeSecond(count);return count;};
  takeSecond(1);
  while(canMerge()){
    let firstWins=0,secondWins=0;
    do{
      if(less()){takeSecond(1);secondWins++;firstWins=0;}
      else{takeFirst(1);firstWins++;secondWins=0;}
    }while(canMerge()&&Math.max(firstWins,secondWins)<minGallop);
    if(!canMerge())break;
    minGallop++;
    do{
      minGallop=Math.max(1,minGallop-1);
      if(forward){
        firstWins=gallopFirst();if(!canMerge())break;
        takeSecond(1);if(!canMerge())break;
        secondWins=gallopSecond();if(!canMerge())break;
        takeFirst(1);
      }else{
        secondWins=gallopSecond();if(!canMerge())break;
        takeFirst(1);if(!canMerge())break;
        firstWins=gallopFirst();if(!canMerge())break;
        takeSecond(1);
      }
    }while(canMerge()&&Math.max(firstWins,secondWins)>=7);
    minGallop++;
  }
  takeSecond(second.length-j);
  takeFirst(first.length-i);
  return values.slice(0,start).concat(forward?merged:merged.reverse(),values.slice(end));
}
// One build per attempt, weakest first: either a few standout ranks (most people) or an all-rounder (some SR/SSR, every UR).
function giftBuild(tier,attempt,id){
  const {attrs,talents}=giftCandidates(),style=randomFor(id,0x91f6)(),r=randomFor(id,0x91f70000+attempt),map=new Map();
  if(tier===4||style<.15){
    const centre=9.6-.3*attempt;
    for(const a of attrs)map.set(a._g,Math.max(1,Math.floor(10**(centre+(r()-.5)*1.2))));
    return map;
  }
  const n=1+attempt%3,top=Math.log10(RARITIES[tier].threshold)+1-Math.floor(attempt/3);
  const pool=giftShuffle(attrs.concat(giftShuffle(talents,r).slice(0,6)),r);
  for(let k=0;k<n;k++)map.set(pool[k]._g,Math.max(1,Math.floor(10**(top-r()*1.5))));
  return map;
}
function giftFor(index){
  const tier=giftTierOf(index);if(!tier)return null;
  let found=giftResolved.get(index);
  if(found===undefined){
    const id=Number(index)+1;found=null;let fallback=null;
    for(let attempt=0;attempt<18&&!found;attempt++){
      giftIndex=index;giftOverrides=giftBuild(tier,attempt,id);
      const identity=identityOf(id);
      for(const f of [.3,.5,.7,.9]){const t=rarityAt(identity,Math.floor(identity.maxAge*f));if(t===tier){found=giftOverrides;break;}if(t>tier&&!fallback)fallback=giftOverrides;}
    }
    found=found??fallback??giftOverrides;
    if(giftResolved.size>4000)giftResolved.delete(giftResolved.keys().next().value);
    giftResolved.set(index,found);
  }
  return found;
}
function rankAt(attribute,index){
  if(index!==giftIndex){giftIndex=index;giftOverrides=null;const g=giftFor(index);giftIndex=index;giftOverrides=g;}
  if(giftOverrides){const rank=giftOverrides.get(attribute._g);if(rank!==undefined)return rank;}
  return naturalRankAt(attribute,index);
}
function scoreForRank(rank){
  const cutoff=RARITIES[1].threshold;
  if(rank>=cutoff)return Math.floor((TOTAL-rank)/cutoff);
  return Math.floor(99+10*Math.log10(cutoff/rank)+1e-10);
}
const TRAITS = [
  ['耐力','保持长时间活动，在疲劳下继续稳定工作的天赋。','跋涉、耕作、长跑'],
  ['爆发力','在极短时间内发出力量、加速或起跳的天赋。','短跑、投掷、负重'],
  ['身体协调','精确控制身体姿态、动作衔接与平衡的天赋。','攀爬、舞蹈、球类'],
  ['反应速度','察觉变化并迅速作出动作的天赋。','躲闪、对抗、紧急操作'],
  ['手眼协调','让双手精确跟随眼睛感知的位置与轨迹的天赋。','缝制、雕刻、精密装配'],
  ['空间推理','在脑海里旋转物体、想象结构与相对位置的天赋。','营造、制图、机械设计'],
  ['数量直觉','快速理解数量关系、规律和数量级的天赋。','估算、交易、数学'],
  ['情景记忆','记住经历中的人物、地点和细节的天赋。','寻路、口述传承、学习'],
  ['语言习得','分辨发音、掌握词汇与语言结构的天赋。','交涉、翻译、口头表达'],
  ['音高辨识','区分和再现声音高低、音程与旋律的天赋。','歌唱、调律、作曲'],
  ['节奏感','感知节拍与时间间隔，并稳定复现它们的天赋。','歌舞、合奏、协同劳动'],
  ['图案辨识','从复杂细节里发现重复规律与微小差异的天赋。','辨踪、织造、资料分析'],
  ['情绪感知','从语气、神情与动作中察觉情绪变化的天赋。','照护、调解、团队协作'],
  ['创意联想','在不同经验之间建立新联系、想到新办法的天赋。','讲故事、发明、创作'],
  ['嗅觉辨别','在混合气味中分辨细小差别的天赋。','料理、寻迹、调香'],
  ['味觉辨别','对食物中的细微味道和变化特别敏感。','品鉴、酿造、调味'],
  ['触觉分辨','用指尖辨认细微纹理与形状的天赋。','雕刻、纺织、修复'],
  ['色彩辨别','分辨相近颜色、明暗和色温的天赋。','染色、绘画、材料辨识'],
  ['方向感','感知身体方位并记住路线的天赋。','旅行、寻路、航行'],
  ['专注力','持续投入同一项任务并抵御干扰的天赋。','抄写、测量、训练'],
  ['手指灵活','快速精确地独立控制手指的天赋。','演奏、编织、装配'],
  ['听觉定位','根据声响判断来源位置与距离的天赋。','辨踪、协作、表演'],
  ['视觉搜索','从拥挤的视野中快速找出目标的天赋。','采集、质检、搜索'],
  ['运动模仿','看过动作后迅速理解并复现的天赋。','舞蹈、体操、手工'],
];
const SKILLS = `-190000|10|0:厨艺:把不同食材、火候和调味组合成一道好菜/2:食物保存:控制温度、盐分、湿度或干燥过程，延长食物保存时间
-9000|12|6:发酵:调节原料、温度与时间，让酿造及其他发酵过程稳定进行/8:烘焙:调配原料并控制醒发、炉温与烘烤时间
-190000|10|13:植物辨识:根据外形、气味和生长环境辨认植物/14:追踪:从脚印、断枝和其他环境痕迹辨认行进路线/15:垂钓:选用钓点、饵料与合适的时机/18:野外寻水:根据地形、植被和天气判断水源位置/19:生火:根据材料与环境条件稳定获得并维持火种
-10000|11|21:耕作:依照土地、天气与季节安排种植和农事/22:灌溉:引水并按土壤与作物分配用水/23:畜牧:辨认牲畜状态，安排放牧、饲料和照料/24:园艺:培育、修剪并养护多种植物/27:动物训练:让动物逐渐适应指令和协作
-3000|13|29:制盐:选择卤水并控制蒸发结晶
-190000|10|30:制器:选择材料并把它加工成适合使用的工具/31:雕刻:根据木、石或骨等材料的质地刻出形体和纹样/34:皮革加工:把原皮加工成稳定柔韧、适于制作物品的材料/35:编织:用草、藤、绳线等材料编出稳固的器物或织面/38:缝纫:让布料或皮革精确拼合/39:染色:用媒染和染浴让颜色均匀持久
-12000|12|41:制陶:处理陶土、塑形并控制干燥和烧制/43:纺织:处理纤维并控制经纬密度、纹样和布面质感/44:刺绣:用针脚在材料表面表现纹样/45:纺纱:将纤维捻成粗细和张力均匀的线
-4500|14|48:金属加工:通过铸造、锻打或切削把金属制成可用部件/50:首饰制作:切磨、搭配并固定不同饰品材料/51:玻璃工艺:处理玻璃原料并控制熔化、成形和冷却
-1500|15|52:锻造:通过加热、锤打和冷却使金属成形
-200|13|55:造纸:制备纤维浆并抄成均匀的纸张/56:装裱:为纸本和织物作品整平、衬托和加固
550|14|57:印刷:制备版面，控制上墨与转印效果
-190000|11|60:木工:量取尺寸并制作稳定的木质部件/62:造船:让船体具有足够的浮力、结构强度和稳定性/63:划船:根据水流和船体状态调整划桨与转向/64:野外搭建:用现有材料搭建能防风避雨的临时住处/65:辨路:结合地形和地标选择路线并保持方向/66:攀登:在陡峭地形中选择路线、抓点和落脚点/67:游泳:控制水中姿势、呼吸和体力分配
-7000|14|68:营造:依据用途、材料和受力条件搭建稳定结构/72:道路施工:处理路基、排水和路面材料
-3500|15|74:航海:结合风、水流和船舶状态控制航向/75:导航:借助位置观测和参照物确定方位与行程/76:驾驭:稳定控制早期车马或其他陆上役用交通工具/78:制图:把实地测量结果转换成清晰的地图
-190000|9|80:歌唱:稳定控制音准、音色和呼吸/81:舞蹈:编排并准确表现身体动作/82:讲故事:组织叙事节奏与细节，让听众跟上情节/84:打击乐:准确控制节奏、力度和音色/86:绘画:用线条、色彩和明暗描绘形体或组织画面/88:装饰设计:根据用途组织纹样、材料和配色
-4000|13|89:乐器演奏:用稳定的指法或气息控制音准、力度和音色/91:作曲:组织旋律、节奏和曲式/92:诗歌:用节奏、意象和结构表达情绪与思想/93:书法:用笔画、字形和章法组织文字/94:写作:把观察、见闻和复杂事项组织成清晰的文字/95:导演:统筹表演、空间和叙事的节奏/97:翻译:在不同语言之间准确传达含义与语气
-190000|10|98:照护:观察被照顾者的需求并提供持续帮助/99:护理:清洁、包扎并持续观察伤病变化/100:修补:判断损坏原因并选择合适的修复方式/101:教学:根据学习者表现调整讲解和练习/102:协商:协调不同人的利益并找到可接受的方案/103:纠纷调解:听取多方意见并化解矛盾/106:物资管理:在有限资源下安排存放、周转与分配
-6000|13|107:交易:判断需求、价值与时机，完成交换/108:仓储:按保质、周转与搬运条件安排库房/109:会计:记账、核对收支并识别数量差异
-3300|14|110:算术:熟练处理数量、比例与基本计算/111:几何:用图形与逻辑理解空间和形状关系/112:历法:辨认自然周期并组织成可使用的纪时规则/113:天文观测:持续记录天空变化并识别周期与异常/114:文献整理:归类、校勘并保存不同来源的记载/116:草药辨识:观察形态并区分相近的传统药用植物
1500|15|118:实验设计:控制变量并设置可重复的对照/119:测量:用仪器或参照物估计尺寸、距离及其误差
1800|15|120:机械维修:根据运转状况排查并修复机械故障/122:摄影:借助取景、光线和曝光表现画面/123:交通调度:协调交通工具、线路与运行时刻
1870|16|125:电路维修:根据线路结构找出并修复电气故障/126:驾驶:在不同路况下稳定控制机动车辆/127:录音:安排拾音、增益和各音轨的平衡/128:剪辑:安排镜头、声音和片段的顺序及节奏
1905|17|129:飞行:在各个飞行阶段稳定操控航空器/131:影像诊断:根据成像辨认身体结构与异常
1945|16|132:编程:把任务和规则转化为可靠的程序/133:数据分析:清理数据并从数量关系中提炼结论/134:电子设计:设计和调试电子装置
1990|13|136:建模:构建可用的三维结构、拓扑和材质/137:游戏设计:用规则、反馈与关卡组织互动体验
-190000|11|138:石器制作:选择并加工石料以形成合用的刃口|-1800
-3300|12|140:抄写:手工复制书籍或文书并保持文本准确|1910
-1700|15|142:帆船操控:依风向调整船帆及航向以保持船速
-1200|14|143:皮甲制作:拼接并加固护具使其贴合身体|1790
-900|14|144:弓术:掌握开弓、瞄准和稳定发力/145:摔跤:用重心变化与技术控制对手/187:武术:掌握攻防动作、步法与身体控制
850|15|146:活字排版:把字模排成版面并校正错字和留白|1975
1780|16|147:蒸汽机操作:调节压力和供汽使动力设备平稳工作|1970
1850|15|148:新闻采访:核实线索并通过提问取得可用材料/149:平面设计:用版式、图形与文字清楚传达信息
1890|15|150:电影表演:在镜头前维持连贯的动作、情绪和节奏/151:电影摄影:用镜头、光线和运动组织画面叙事
1900|16|152:汽车维修:诊断车辆故障并检修机械与电子部件/153:供应链管理:协调供货、库存和运输以应对需求变化
1920|16|154:广播主持:用声音和节奏组织现场节目/155:工业设计:在功能、结构与量产工艺之间取得平衡
1930|16|156:飞行导航:用航图与仪表判断航向并规划飞行/157:运动训练:安排专项练习与恢复来提升竞技表现
1863|14|160:足球:处理传接、跑位和射门中的时机
1867|15|161:拳击:控制步法、距离和出拳节奏
1891|14|158:篮球:运用跑位、控球和投篮协作得分/159:乒乓球:读取旋转和落点并组织回合
1955|16|162:质量管理:追踪缺陷来源并改进生产流程/163:自动化:用传感器与控制系统稳定重复流程
1965|16|164:软件架构:组织模块、接口和数据流以支持维护/165:计算机图形:用算法表现几何、材质和光照
1975|15|166:芯片设计:组织电路结构并验证逻辑与时序/167:数字音频:处理、混合和修复数字声音
1985|16|168:产品设计:验证用户需求并改进产品结构与体验/169:用户研究:通过访谈与测试理解用户的需求和行为
1993|14|170:网页开发:实现网页界面、交互与浏览器兼容性/171:网络管理:配置网络并诊断连接和性能问题/172:数字绘画:用数字工具完成构图、色彩与笔触表达
1995|15|173:信息安全:识别系统风险并制定防护措施/174:交互设计:安排界面反馈、流程和状态以支持操作/175:数字特效:把数字图像与实拍画面融合成连贯镜头
2000|13|176:电子竞技:在竞技游戏中练习操作、判断和团队协作/177:短片制作:组织镜头、叙事与剪辑完成短片
2005|15|178:网络运营:维护线上社群并根据反馈调整内容/179:数据可视化:将数据变成能准确传达信息的图表/180:移动开发:为手机实现流畅而可靠的应用
2010|15|181:无人机操控:规划航线并在变化的环境中稳定飞行/182:云平台运维:管理云端服务的容量、监控和故障恢复/183:短视频创作:用短时长的视听表达讲清主题/184:直播主持:实时组织内容、回应观众并维持节奏
2013|16|185:机器学习:选择数据与模型并检验预测质量/186:增强现实:把数字内容对齐到真实空间与画面`.trim().split('\n').flatMap(line=>{
  const [since,minAge,entries,until]=line.split('|');
  return entries.split('/').map(entry=>{
    const [index,name,description]=entry.split(':');
    return {seed:Number(index)+TRAITS.length,name,description:description+'。',since:Number(since),until:until?Number(until):Infinity,minAge:Number(minAge)*12};
  });
});
const EXTRA_TRAITS=`握力:手部抓握与持续发力特别强
平衡感:在窄处、斜坡和晃动中稳住身体
耐寒:在寒冷中保持体温与灵活
耐渴:长时间缺水仍能维持状态
愈合力:伤口与劳损恢复得快
夜视:在昏暗光线下看清细节
敏锐听力:能听见极细微的声音
投掷准度:扔出的东西落点精准
弹跳力:起跳高度与距离出众
水性:在水中自然放松，浮得稳游得快
耐痛:能承受明显的疼痛而不失控
消化力:什么都吃得下，吸收得好
手稳:双手长时间保持稳定不抖
晨间精力:一早醒来就精神饱满
心算:不借工具就能快速算出结果
逻辑推理:从已知条件一步步推出结论
抽象思维:把具体事物归纳成一般规律
类比能力:在不同事物间找到相似结构
好奇心:对新事物总想弄个明白
工作记忆:脑中同时处理多件事不乱
长期记忆:多年前的事也记得清楚
面孔记忆:见过一面的人就认得
名字记忆:听过的名字很少忘记
数字记忆:一串数字过目不忘
时间感:不看时间也能估得很准
估距:目测距离误差很小
估重:掂一掂就知道有多重
预判:提前猜到事情会怎么发展
谋略:善于安排步骤、权衡得失
规律学习:很快摸清一件事的门道
语法感:一听就知道句子通不通
口音模仿:能学像各地的口音
词汇量:记得住并用得出大量词语
想象力:脑中能浮现生动具体的画面
审美力:一眼看出什么好看、什么别扭
色彩记忆:记得住见过的颜色
形状记忆:记得住物体的轮廓细节
空间记忆:走过一遍的地方都记得布局
音色辨别:分得清相似声音的细微差别
和声感:听得出几个声音是否和谐
耐心:能长时间等待和重复而不烦躁
毅力:认定的事能坚持很久
冷静:危急时刻依旧头脑清楚
胆量:面对危险敢于上前
乐观:困境中也看得到出路
幽默感:能让周围的人笑出来
同理心:设身处地体会他人的处境
说服力:三言两语就让人改变主意
口才:说话条理清楚、引人入胜
领导力:众人愿意听从其安排
合作性:与人配合默契
感染力:情绪能带动身边的人
自律:不用人管也能按计划行事
好胜心:越有竞争越能发挥
适应力:换了环境很快就能习惯
抗压力:压力之下依然能正常发挥
细心:很少遗漏细节
条理性:做事有先后、有章法`.split('\n').map((line,i)=>{const [name,description]=line.split(':');return {seed:1000+i,name,description:description+'。'};});
const ABILITIES = TRAITS.map(([name,description,examples],seed)=>({seed,name,description,examples}))
  .concat(SKILLS,EXTRA_TRAITS)
  .map(ability=>{
    const rng=randomFor(7001+ability.seed*857,0xbb67ae85);
    let multiplier=2*Math.floor(rng()*(TOTAL/2))+1;
    if(multiplier%5===0)multiplier+=2;
    return {...ability,multiplier:BigInt(multiplier),offset:BigInt(Math.floor(rng()*TOTAL))};
  });
const ABILITY_INDEX_BY_NAME=new Map(ABILITIES.map(({name},i)=>[name,i]));
// HISTORICAL_PROFILES loaded from /data-historical.js
const historicalProfile = id => Object.hasOwn(HISTORICAL_PROFILES, id) ? HISTORICAL_PROFILES[id] : null;
const historicalProfileWishes = new Map();
for (const [,,,wishes] of Object.values(HISTORICAL_PROFILES)) {
  for (const [,zh,en] of wishes) historicalProfileWishes.set(zh,en);
}
const HISTORICAL_TALENT_FIXES={
  "75937021400":[[["雕刻",2,180]],[]],
  "78995603863":[[["雕刻",37,204]],[]],
  "83284247468":[[["印刷",328,240]],[]],
  "90367273354":[[["印刷",1094,396]],[]],
  "89552293038":[[["摄影",488,228]],[]],
  "91335335526":[[["摄影",196,347]],[]],
  "85225810904":[[["护理",91,368],["算术",2203,452]],[]],
  "89206317686":[[["编程",41,457]],[]],
  "47544983533":[[["造纸",58,678]],[]],
  "64395533724":[[["活字排版",18,822]],[]],
  "73975631688":[[["活字排版",21,666]],[]],
  "48013848730":[[["天文观测",167,300]],[]],
  "53863622868":[[["几何",188,240]],[]],
  "41390116273":[[["几何",9,216]],[]],
  "40295989094":[[["几何",6,216]],[]],
  "83769709234":[[["几何",19,216]],[]],
  "73806755601":[[["航海",78,408],["导航",224,408]],[]],
  "77655538441":[[["航海",747,369]],[]],
  "75569486235":[[["航海",257,360]],[]],
  "75350772093":[[["航海",69,252]],[]],
  "76057503412":[[["航海",84,294]],[]],
  "82301228952":[[["制图",136,363],["航海",103,216]],[]],
  "43617863174":[[["协商",4346,294]],["航海"]],
  "57011271700":[[["翻译",191,510],["语言习得",535,0]],[]],
  "58646355836":[[["教学",804,300]],[]],
  "65401339203":[[["文献整理",139,558]],[]],
  "65444672584":[[["诗歌",527,240]],[]],
  "70256428192":[[["诗歌",1146,216]],[]],
  "48693472206":[[["写作",820,360]],[]],
  "76130861198":[[["翻译",442,450]],[]],
  "86289084331":[[["录音",87,370]],[]],
  "83408669950":[[["摄影",43,730]],[]],
  "84100267503":[[["摄影",40,614]],[]],
  "84812956979":[[["触觉分辨",321,0]],["机械维修"]],
  "39140235097":[[["飞行",17,440]],[]],
  "75451399853":[[["飞行",13,388]],[]],
  "88968715783":[[["歌唱",1064,228]],[]],
  "91116800129":[[["作曲",378,192]],[]],
  "80927643439":[[["乐器演奏",165,180]],[]],
  "47498828256":[[["文献整理",270,300]],[]],
};
const HISTORICAL_WISH_FIXES={
  "90485193143":[[192,"想把飞行执照考下来","I want to earn my pilot’s license."],[385,"希望能把试飞时学到的东西用在太空飞行上","I hope what I learned as a test pilot helps me fly in space."],[461,"希望降落时能找到一块平坦的月面","I hope we find a flat patch of lunar ground to land on."],[468,"希望下一个去月球的人，能从我们的记录里学到东西","I hope the next people on the Moon can learn from our records."]],
  "90499307358":[[264,"想把这次飞行的每个步骤都记清楚","I want to remember every step of this flight."],[396,"希望能在轨道上把两艘飞船顺利接到一起","I hope we can bring the two spacecraft together successfully in orbit."],[459,"希望他们从月面起飞后，能顺利跟指令舱会合","I hope they can rendezvous with the command module after they lift off from the Moon."],[466,"想把独自在月球轨道上的感受记下来","I want to write down what it felt like to orbit the Moon alone."]],
  "89966439082":[[252,"希望每次训练飞行都能把飞机安全带回来","I hope I bring the plane home safely after every training flight."],[453,"希望飞船绕完地球还能平安返回","I hope the spacecraft can circle Earth and return safely."],[488,"希望我的飞行记录能帮助下一批宇航员","I hope my flight records help the next group of astronauts."],[918,"希望这次上太空能弄清人在年老时有哪些身体变化","I hope this flight helps explain how the body changes with age."]],
  "90702182651":[[252,"希望下次训练能把降落练得更稳","I hope I can make a steadier landing on my next training flight."],[312,"希望飞船绕地球一圈后能按计划返回","I hope the spacecraft returns as planned after orbiting Earth."],[326,"希望自己还能继续飞行，把训练经验教给其他人","I hope I can keep flying and pass on what I learned in training."]],
  "89206317686":[[445,"想让这台机器能照着写下来的步骤依次算下去","I want the machine to carry out the calculations in the order I write them."],[541,"希望写程序的人可以把常用步骤交给编译程序处理","I hope programmers can leave routine operations to the compiler."],[625,"想让不同的机器也能理解同一种编程语言","I want different machines to understand the same programming language."]],
  "89802788143":[[306,"希望有更多年轻人站出来争取平等的权利","I hope more young people step forward for equal rights."],[529,"希望隔着牢门，外面的人也能听见我们的声音","I hope people outside hear us even through the prison gates."],[859,"希望谈判能让所有人都有投票的权利","I hope the talks secure the right to vote for everyone."],[910,"希望刚有选举权的人，往后的日子也能一点点变好","I hope people who have just won the vote see their lives improve."]],
  "78123519997":[[360,"想量出斜面上滚下的小球，每一段分别走了多久","I want to time the ball as it rolls down each section of the incline."],[546,"想把望远镜磨得更清楚，看看天上的光点究竟是什么","I want to improve the telescope and see what those points of light really are."],[551,"希望明晚天晴，我能再看看木星附近那几个光点","I hope tomorrow’s skies are clear enough to see the points of light near Jupiter again."],[563,"想弄清金星的明暗变化说明了什么","I want to understand what the changing phases of Venus tell us."],[875,"希望力学手稿能在我看不清字之前整理完","I hope my work on mechanics can be put in order before I lose my sight."]],
  "73806755601":[[408,"希望船队借着季风走到目的地，一艘也别掉队","I hope the monsoon carries the fleet to its destination without losing a ship."],[546,"希望船队能辨清新海岸的位置，也能和当地人好好说话","I hope the fleet can chart the new coast and reach an understanding with the people there."],[714,"希望最后这趟远航，老水手和新来的都能平安归来","I hope veterans and newer sailors alike return safely from this voyage."]],
  "43617863174":[[294,"希望能找到往西去的路，也找到月氏人","I hope to find a route west and reach the Yuezhi."],[438,"希望能把西域各地的道路和物产报给朝廷","I hope to tell the court about the routes and goods of the Western Regions."]],
  "65401339203":[[558,"希望这段旧事能从几部不同的史书里核对清楚","I hope comparing several histories clears up what happened here."],[786,"希望后人查阅这部编年史时，能知道每件事的前因后果","I hope readers of this chronicle can see what led up to each event."]],
  "82139181903":[[427,"想把人为什么会在意别人如何看待自己讲清楚","I want to explain why people care how others see them."],[523,"想弄清分工是怎样让一个作坊做出更多东西的","I want to explain how division of labor lets a workshop produce more."],[631,"希望有人能从这些例子里看出，财富是怎样积累起来的","I hope these examples show people how wealth accumulates."]],
  "91335335526":[[347,"希望照片能让人认真看看那些劳动者的生活","I hope these photographs make people look closely at how these workers live."],[647,"想让这片地再长出树来，也想把变化拍下来","I want the land to grow trees again and to photograph it as it changes."]],
  "89552293038":[[267,"希望这卷胶片能把战地上刚刚发生的事留下来","I hope this roll of film records what just happened on the front."]],
  "83284247468":[[831,"想用同一座富士山画出不同的水、云和人间景象","I want to show the same Mount Fuji with different waters, clouds, and people."],[951,"希望手还稳的时候，能把线条画得更有生气","I hope I can bring more life to my lines while my hand is still steady."]],
  "75937021400":[[270,"希望石头的重量能顺着衣褶落下去","I hope the weight of the stone comes through in the folds of the cloth."],[314,"想把这块旧石料里还能留下的形体找出来","I want to find the figure that can still be carved from this old block of marble."],[394,"希望从礼拜堂地上抬头，也看得清画中每个人的动作","I hope every figure’s movement is clear from the floor of the chapel."],[858,"希望穹顶的图画得足够清楚，交到工匠手里还能照着做下去","I hope the plans for the dome are clear enough for the builders to carry on."]],
  "86028701572":[[470,"希望这座门上的人物，有些只靠姿势就能让人看懂","I hope some figures on these doors can speak through posture alone."]],
  "88730760089":[[282,"希望下一次飞行训练能自己把飞机稳稳落下","I hope I can land the plane steadily myself in my next lesson."],[418,"希望跨洋飞行时，云和风别把航线偏得太远","I hope clouds and wind don’t push me far off course over the Atlantic."],[419,"希望这次飞行能让更多女性有机会学开飞机","I hope this flight gives more women the chance to learn to fly."],[474,"希望下一段绕地球的航程还能看得清地标","I hope I can spot the landmarks on the next leg around the world."]],
  "88973767360":[[287,"希望夜里送航空邮件时，也能辨清航线","I hope I can stay on course even on the night airmail flights."],[303,"希望飞越大西洋时，油量撑得到巴黎","I hope the fuel lasts all the way to Paris."],[304,"希望接下来飞长途的人，能知道哪一段最容易迷航","I hope future long-distance pilots know where it is easiest to lose their bearings."]],
  "73975631688":[[666,"希望这一页的每个字都能压得清楚，下一页也一样","I hope every letter prints clearly on this page and on the next."]],
  "64395533724":[[822,"想让烧好的字拆开再排，也能把下一页印整齐","I want the fired characters to print a neat new page after they are rearranged."]],
  "39140235097":[[393,"希望滑翔的时候，机翼能按我们想的方式转过来","I hope we can control how the wings turn when the glider is in the air."],[440,"希望这次有动力的飞行，离地后还能控制方向","I hope we can still steer once this powered flight leaves the ground."]],
  "75451399853":[[341,"想再量一次机翼的升力，看看哪里还能改","I want to measure the lift again and see what we can improve."],[388,"希望起飞以后，这台机器能稳稳多飞一段","I hope the machine can stay steady and fly a little farther once it lifts off."]],
  "84812956979":[[180,"想让同学只用指尖就能把一整行字读下去","I want my classmates to read an entire line with just their fingertips."]],
  "85225810904":[[404,"希望病房能通风，伤病员也都能换上干净的床单","I hope the wards can get fresh air and every patient can have clean bedding."],[452,"希望图上这些数字能说明，有多少病人原本可以活下来","I hope the figures in this chart show how many patients could have survived."]],
  "84100267503":[[506,"希望感光板能把窗外的影子留得再久一点","I hope the plate can hold the image outside the window a little longer."],[614,"希望别人也能按这套方法留下清楚的影像","I hope others can use this method to capture a sharp image."]],
  "86289084331":[[370,"想听机器把刚刚说进去的话原样放出来","I want to hear the machine play back the words just spoken into it."]],
  "86189018868":[[216,"希望这一段独白，剧院最后一排也能听得清","I hope the last row of the theater can hear every word of this monologue."]],
  "75886677431":[[438,"想写清楚地球也在运动时，看到的天体位置该怎么算","I want to explain how to calculate celestial positions if Earth is moving too."]],
  "91199520620":[[512,"希望今天还能平稳地走几步，把想说的话亲口告诉大家","I hope I can take a few steady steps today and tell people what I want to say myself."]],
};
// Replacements are applied only when the original wish fails an identifiable fit check.
const HISTORICAL_WISH_REPLACEMENTS={
  training:['希望接下来的训练能顺利完成','I hope the rest of my training goes well.'],
  flight:['希望这次飞行时，每一步都能按计划做完','I hope every step of this flight goes to plan.'],
  economy:['希望能从这些账目里看清价格为什么会变','I hope these figures help me see why prices change.'],
  economyYouth:['想弄清为什么同一种东西在两处市场卖得不一样贵','I want to know why two markets charge different prices for the same thing.'],
  economyElder:['希望后来研究这些问题的人，能用新的证据再算一遍','I hope later researchers check the numbers against new evidence.'],
  elected:['希望接手的人能把这项工作接着做下去','I hope whoever takes office next carries this work on.'],
  clock:['想弄明白影子为什么会在一天里慢慢移过去','I want to understand why the shadows move slowly across the ground all day.'],
  earlyStudy:['想找一个能安静算题和记笔记的地方','I want somewhere quiet to work through problems and make notes.'],
  earlySupport:['希望有人愿意让我继续做手头的研究','I hope someone will let me continue this work.'],
  computation:['希望换个办法以后，算出来的结果也一样','I hope a different method gives the same result.'],
  proof:['希望我能弄清这两条看起来无关的结论为什么能连在一起','I hope I can work out what connects these apparently unrelated conclusions.'],
  laboratory:['希望今天的结果可以再做出来一次','I hope I can reproduce today’s result.'],
  scholarship:['希望这次能多抄几段想留下来的文字','I hope to copy a few more passages worth keeping.'],
  manuscript:['希望写下来的这些篇章能有人耐心读一读','I hope someone takes the time to read what I’ve put down.'],
  official:['希望能遇到一位愿意让我做实事的人','I hope to meet someone who’ll let me take on work that matters.'],
  childhoodReading:['想把今天听来的那段话再记牢一点','I want to remember more of what I heard today.'],
  dance:['希望能把这段舞步练得又稳又轻','I hope to make these steps both light and steady.'],
  danceLate:['想把以前练过的那段舞再跳一次','I want to dance that piece I used to practice one more time.'],
  marble:['想把石料里还没露出来的形体再理清一点','I want to bring out the shape still hidden in the stone.'],
  overland:['希望探清下一段陆路上哪里能饮水和歇脚','I hope to find water and a place to rest on the next leg overland.'],
};
for(const texts of Object.values(HISTORICAL_WISH_REPLACEMENTS)){
  historicalProfileWishes.set(...texts);
}
for(const phases of Object.values(HISTORICAL_WISH_FIXES)){
  for(const [,zh,en] of phases)historicalProfileWishes.set(zh,en);
}
const ELECTED_OFFICE_COUNTRIES=new Set(['US','GB','CA','AU','NZ','IN','JP','ZA','BR','AR','CL','MX','KR','PH','IS','IE','IL']);
const EAST_ASIAN_EXAM_COUNTRIES=new Set(['CN','TW','HK','MO','KR','KP','VN']);
const ZHANG_QIAN_ID=43617863174;
const DAVID_RICARDO_ID=83617642782; // Ricardo worked as a stockbroker before writing on economics.
function correctedHistoricalWish(id,historical,age,year,wish){
  const personal=HISTORICAL_WISH_FIXES[id]?.findLast(([fromAge])=>age>=fromAge);
  if(personal)return {text:personal[1],kind:'famous',id:0};
  if(!wish)return wish;

  const {occupation,country,categoryIndex}=historical;
  const text=wish.text;
  const rawTitle=historicalById.get(id)?.[3]??historical.title;
  const rulerWithElection=categoryIndex===2&&/(总统|首相|总理)/.test(rawTitle)&&
    (ELECTED_OFFICE_COUNTRIES.has(country)||country==='FR'&&year>=1870||country==='DE'&&year>=1949);
  const mathematician=occupation==='MATHEMATICIAN'||/数学家/.test(rawTitle);
  const officeExam=categoryIndex===4&&(!EAST_ASIAN_EXAM_COUNTRIES.has(country)&&year<1800||country==='CN'&&year<605);

  let correction;
  if(occupation==='ASTRONAUT'&&age>=14*12)correction=age<18*12?'training':'flight';
  else if(occupation==='ECONOMIST'&&categoryIndex===6&&id!==DAVID_RICARDO_ID&&/小买卖|橱窗|生意|起步的钱|合伙人|大买卖|公司|账面|产业/.test(text)){
    correction=age<18*12?'economyYouth':age<55*12?'economy':'economyElder';
  }else if(rulerWithElection&&text==='希望儿孙们别为了这把椅子反目')correction='elected';
  else if(year<1200&&text==='想把家里的钟拆开看看')correction='clock';
  else if(year<1400&&text==='希望能有一间自己的小实验室'&&(mathematician||occupation==='LINGUIST'||occupation==='PHILOSOPHER'))correction='earlyStudy';
  else if(year<1450&&text==='希望研究的钱能批下来')correction='earlySupport';
  else if(text==='希望明天观测是个晴天'){
    if(mathematician||occupation==='COMPUTER SCIENTIST'||occupation==='LINGUIST')correction='computation';
    else if(occupation==='CHEMIST')correction='laboratory';
  }else if(year<1200&&mathematician&&text==='希望这个实验能成功')correction='proof';
  else if(year<1500&&text==='希望这次稿子别被退回来')correction='manuscript';
  else if(year<500&&text==='希望第一本书能出版')correction='scholarship';
  else if(officeExam&&text==='希望这次考试能中')correction='official';
  else if(officeExam&&text==='希望能考个好名次让家里高兴')correction='childhoodReading';
  else if(occupation==='DANCER'&&/练琴|嗓子|没写完的曲子|写出一首/.test(text))correction=age>=55*12?'danceLate':'dance';
  else if(occupation==='SCULPTOR'&&text==='希望能画出心里那种颜色')correction='marble';
  else if(id===ZHANG_QIAN_ID&&text==='想知道海的那边是什么')correction='overland';
  return correction?{text:HISTORICAL_WISH_REPLACEMENTS[correction][0],kind:'famous',id:0}:wish;
}

// HISTORICAL_EDITORIAL_TALENTS loaded from /data-historical.js

function curatedTalents(talents) {
  return talents.map(([name,rank,fromAge]) => ({
    i:ABILITY_INDEX_BY_NAME.get(name), rank, tier:tierForRank(rank), fromAge,
  }));
}
const ABILITY_ERAS=[...new Set(ABILITIES.flatMap(({since,until})=>[since,until]).filter(Number.isFinite))].sort((a,b)=>a-b);
const ABILITY_POOLS=ABILITY_ERAS.map(year=>ABILITIES.flatMap((ability,i)=>
  !ability.minAge||year>=ability.since&&year<ability.until?[i]:[],
));
function abilityRanks(identity,year){
  const index=BigInt(identity.id-1);
  const era=ABILITY_ERAS.findLastIndex(since=>since<=year);
  return ABILITY_POOLS[Math.max(0,era)].map(i=>({i,rank:rankAt(ABILITIES[i],index)}));
}
function abilities(identity,age,year,aptitude){
  const ranks=abilityRanks(identity,year),tags=[];
  for(const {i,rank} of ranks){
    if(rank>RARITIES[1].threshold)continue;
    const ability=ABILITIES[i];
    tags.push({i,rank,tier:tierForRank(rank)});
  }
  const early=earlyTalent(identity,age);
  if(early)tags.push(early);
  return tags.sort((a,b)=>a.rank-b.rank);
}
// A few people born long before a modern craft existed still carry a rare gift for it.
const MODERN_TALENTS=ABILITIES.flatMap((ability,i)=>ability.since>=1850&&ability.minAge?[i]:[]);
function earlyTalent(identity,age){
  if(identity.historical||age<96)return null;
  const index=BigInt(identity.id-1),lucky=randomFor(identity.id,0x7e1a0c31)()<.02;
  let best=null;
  for(const i of MODERN_TALENTS){
    if(ABILITIES[i].since<=identity.birth+110)continue;
    const rank=rankAt(ABILITIES[i],index);
    if(rank<=RARITIES[2].threshold||lucky&&rank<=RARITIES[1].threshold)if(!best||rank<best.rank)best={i,rank,tier:tierForRank(rank),early:true};
  }
  return best;
}
// Careers that can put a rare talent to use; anyone else with that talent is working against it.
const CAREER_FIT=[
  ['足球',/足球|运动员|教练/,'足球运动员'],['篮球',/篮球|运动员|教练/,'篮球运动员'],['乒乓球',/乒乓|运动员|教练/,'乒乓球运动员'],
  ['拳击',/拳击|运动员|教练/,'拳击手'],['运动训练',/运动员|教练/,'教练'],['电子竞技',/电竞|主播/,'电竞选手'],
  ['编程',/程序|工程师|研究/,'程序员'],['软件架构',/程序|工程师/,'程序员'],['网页开发',/程序|工程师|设计/,'程序员'],['移动开发',/程序|工程师/,'程序员'],
  ['机器学习',/程序|工程师|研究|分析/,'算法工程师'],['数据分析',/分析|研究|会计|程序/,'数据分析师'],['信息安全',/程序|工程师/,'安全工程师'],
  ['云平台运维',/程序|工程师|运维/,'运维工程师'],['芯片设计',/工程师|研究/,'芯片工程师'],['电子设计',/工程师|研究|维修/,'电子工程师'],
  ['歌唱',/歌手|音乐|主播|演员/,'歌手'],['作曲',/音乐|歌手/,'音乐人'],['乐器演奏',/音乐|歌手/,'乐手'],['电影表演',/演员/,'演员'],
  ['绘画',/画|设计|艺术/,'画家'],['数字绘画',/画|设计/,'插画师'],['写作',/作家|作者|记者|编辑|创作者/,'作家'],['诗歌',/诗人|作家|编辑/,'诗人'],
  ['导演',/导演|摄影|创作者/,'导演'],['电影摄影',/摄影|导演/,'摄影师'],['短视频创作',/创作者|主播/,'网络创作者'],['飞行',/飞行员/,'飞行员'],
].map(([name,fits,job])=>({i:ABILITY_INDEX_BY_NAME.get(name),fits,job}));
function careerTalent(tags,year,age){
  if(year<1950||age<216)return null;
  let best=null;
  for(const fit of CAREER_FIT){
    const tag=tags.find(tag=>tag.i===fit.i&&!tag.early&&tag.tier>=2);
    if(tag&&(!best||tag.rank<best.tag.rank))best={...fit,tag};
  }
  return best;
}
const EPOCHS = [
  [-189999,-49999,7.8561,2,2_000_000,.41,.14,52],
  [-49999,-7999,1.13779,2_000_000,5_000_000,.43,.12,51],
  [-7999,1,46.02533,5_000_000,300_000_000,.44,.11,53],
  [1,1201,26.59134,300_000_000,450_000_000,.43,.1,55],
  [1201,1651,12.782,450_000_000,500_000_000,.42,.10,55],
  [1651,1751,3.17193,500_000_000,795_000_000,.40,.09,56],
  [1751,1851,4.04624,795_000_000,1_265_000_000,.39,.08,58],
  [1851,1901,2.90024,1_265_000_000,1_656_000_000,.34,.07,60],
  [1901,1951,3.39020,1_656_000_000,2_499_000_000,.26,.05,66],
  [1951,2001,6.06499,2_499_000_000,6_149_000_000,.13,.027,73],
  [2001,2011,1.364,6_149_000_000,6_986_000_000,.075,.013,76],
  [2011,2023,1.69028,6_986_000_000,7_963_500_000,.046,.009,79],
  [2023,2027,.51,7_963_500_000,8_250_000_000,.037,.007,80],
].map(row=>[row[2],row]);
const REGIONS = ['东非','西亚','南亚','东亚','欧洲','北非','美洲','东南亚','大洋洲','西非'];
const REGIONAL_WEIGHTS = [
  [100,0,0,0,0,0,0,0,0,0],
  [56,12,8,7,4,5,0,3,2,3],
  [9,16,19,26,12,8,3,3,1,3],
  [5,11,24,30,13,5,5,3,1,3],
  [5,9,25,29,15,4,5,4,1,3],
  [4,8,23,30,17,4,4,5,1,4],
  [4,8,22,30,18,4,5,5,1,4],
  [5,6,21,28,19,3,9,5,1,3],
  [5,6,21,24,18,3,12,6,1,4],
  [7,6,24,22,11,4,13,7,1,5],
  [9,6,25,19,8,5,13,8,1,6],
  [10,6,25,17,8,5,13,8,1,7],
  [12,6,24,14,7,6,13,8,1,9],
];
const AGRARIAN_WORK=/农|耕|牧|采集|编篮|制绳|摘果|樵|渔民|放羊/;
const PROFILES = {
  // [male given names, female given names, family or bynames, art, livelihoods]
  early:['阿卡/纳鲁/伊塔/乌安/阿罗/桑努/塔姆/洛卡','伊拉/娜拉/乌玛/阿沙/艾纳/米卡/苏安/塔娅','岩雀/赤石/小鹿/北风/芦苇/细雨/白羽/星火','tribal','采集者/制石人/猎手/采蜜人/火种照看者/编篮人'],
  chinaEarly:['昌/羽/成/武/启/丰/吉/安/季/平','姬/姜/瑶/兰/婉/宁/桑/辛/芷/妤','田/陈/宋/韩/吴/郑/周/秦/梁/许/孟/李/赵/冯/邓/任/吕/张/王/杨/郭/朱/高','han','农人/陶工/制弓人/木匠/织户/盐工/赶车人/磨坊帮工'],
  chinaImperial:['明远/元和/庆安/伯安/德明/子宁/仲平/景文/守义/安成/存善/彦青/如松/伯玉','阿莲/素月/玉娘/静娘/小满/春桃/清禾/芸娘/荷香/阿梅/云英/月娥/翠珠/阿绣','陈/吴/赵/沈/周/王/孙/李/郑/钱/林/何/杨/柳/徐/陆/张/许/朱/黄/宋/冯/罗/胡/刘/梁','han','农户/制纸人/织工/挑夫/木匠/卖茶人/药铺帮工/陶工/船工'],
  chinaModern:['建国/志远/子航/伟民/文泽/明宇/永安/浩然/志成/海平/嘉乐/立新','雨桐/晓梅/丽华/秋萍/思宁/佳怡/欣悦/子涵/文静/雨薇/慧珍/佳敏','张/王/陈/李/刘/黄/吴/赵/林/何/杨/周/朱/徐/罗/梁/谢/许/邓/韩','modern','教师/司机/车间工人/厨师/护士/店员/工程师/果农/邮递员'],
  japan:['太郎/一郎/次郎/义直/清次/新吉/宗助/彦三/定吉/康平','阿菊/阿梅/小春/阿松/小夜/阿鹤/铃/千代/志乃/阿花','石井/田中/藤原/佐藤/山本/小林/高桥/井上/松田','han','农人/木匠/织工/渔民/制陶人/店铺帮工'],
  india:['阿南达/拉维/戈帕尔/南达/阿迪蒂亚/维贾亚/苏达尔山/德瓦/马达夫/维什努','米拉/乌玛/卡维塔/卡玛拉/拉塔/高丽/西塔/玛拉/帕德玛/沙萝迦','达塔/森/达斯/拉奥/古普塔/库马尔/夏尔马','drape','农人/磨坊帮工/陶工/织工/牧人/香料商贩/油灯匠/挑水人'],
  indoModern:['阿里夫/拉赫曼/阿迪/巴尤/哈桑/里扎/法里德/达尔马','阿尤/拉妮/蒂卡/尤莉/维达/蒂薇/玛雅/丽娜','普特拉/萨普特拉/维贾亚/萨里','modern','教师/渔民/商店店员/司机/邮递员/护士/裁缝'],
  southeast:['阿贡/瓦扬/古德/达尔马/阿南/苏拉/詹达/维拉','斯丽/蒂薇/阿尤/达拉/占塔/拉蒂/阿妮/玛雅','稻香/雨季/白鹭/河湾/木棉','drape','稻农/制篮人/捕鱼人/染布工/船匠/赶集小贩'],
  tamil:['坎南/马兰/塞尔万/阿鲁兰/维兰/帕兰尼/库马兰/穆图','瓦莉/卡妮/阿穆达/米娜/蓬妮/卡亚尔/坦加姆/塞尔薇','穆图/坎南/维兰','drape','稻农/纺纱人/捕鱼人/陶工/卖花人/织工/赶集小贩'],
  iran:['阿尔达希尔/巴赫拉姆/纳尔塞/霍尔米兹德/瓦尔丹/米赫尔达特/沙普尔/法尔哈德','阿娜希塔/鲁达贝/阿扎德/帕丽/阿尔忒米西亚/古尔娜尔/霍玛/米特拉','米赫尔/巴赫拉姆/达里乌什','wrap','牧人/织工/陶工/修渠人/磨坊帮工/驿站帮工/染布工'],
  persian:['礼萨/侯赛因/阿巴斯/马吉德/巴赫拉姆/哈米德/法尔哈德/纳赛尔','法丽德/设林/蕾拉/帕丽萨/雅丝敏/玛丽亚姆/萨拉/尼卢法尔','侯赛尼/拉希米/卡里米/阿米尼/努里','wrap','织工/农人/陶工/木匠/赶驼人/染布工/烘饼师'],
  swahili:['贾马尔/哈桑/贾法尔/哈米西/卡西姆/朱马/哈米德/阿里','阿米娜/莱拉/扎伊娜布/阿莎/哈利玛/玛丽亚姆/阿米拉/法蒂玛','哈桑/阿里/朱马/马苏德','wrap','渔民/编篮人/市集商贩/码头工/染布工/木匠/椰农'],
  nileLate:['阿波罗/塞拉皮翁/赫拉克利德斯/托勒迈奥斯/哈里波克拉特斯/伊西多罗斯','赫拉伊斯/塔伊斯/尤多西娅/克莱娅/贝勒尼基/索菲娅/菲罗忒拉','河湾人/南岸人/船工之家','egypt','船工/尼罗河农人/制陶人/编席工/磨坊帮工/面包师/渔民'],
  westAncient:['纳布·伊丁/伊鲁姆/巴鲁/阿达德/拉马苏/恩利尔/伊丁/伊什梅','伊娜娜/塔什美图/阿玛特/尼娜/贝拉特/阿雅/塔巴妮/伊拉特','陶工之子/河西人/织户之家/来自东渠','drape','泥砖匠/牧羊人/制陶人/运粮人/纺织工/耕作者'],
  west:['哈桑/奥马尔/优素福/伊斯梅尔/哈立德/阿里/萨利姆/易卜拉欣/穆萨/卡里姆/艾哈迈德','法蒂玛/莱拉/玛丽亚姆/扎伊娜布/阿伊莎/阿米娜/萨尔玛/雅斯敏/纳迪娅/哈迪贾','本·哈桑/本·优素福/本·穆萨/本·萨利姆','wrap','陶工/农人/赶驼人/木匠/染布工/香料商贩/驿站帮工/面包师'],
  mediterranean:['盖乌斯/马库斯/提图斯/卢基乌斯/费利克斯/尼坎德罗斯/腓力/狄奥尼西奥斯/克里昂','尤利娅/奥克塔维娅/莉维娅/福斯塔/普里玛/菲拉/泰娅诺/墨利忒/阿瑞忒','瓦莱里乌斯/弗拉维乌斯/科尔内利乌斯/塞孔杜斯','roman','橄榄农/制瓦工/陶工/渔民/磨坊帮工/船员/羊倌/搬运工'],
  europe:['托马斯/马丁/彼得/扬/约翰/伊万/雅各布/安德烈/尼古拉/亨利/保罗/马泰奥','安娜/伊丽莎白/海伦娜/阿格妮丝/玛格丽特/卡塔琳娜/索菲娅/玛尔塔/贝娅特丽丝/约翰娜/玛丽','米勒/施密特/贝克/彼得森/诺瓦克/杜邦/泰勒/费舍尔/克劳斯','cap','佃农/磨坊工/牧羊人/制鞋匠/铁匠/裁缝/面包师/码头工'],
  egypt:['阿蒙摩斯/霍里/帕内赫西/帕赫里/哈伊/潘赫西/纳赫特/门图','梅丽特/塔伊塞特/穆特梅里/娜芙蕾/亨努特/伊西特/塔赫内特/奈杰梅特','河湾人/棕榈园人/陶户之家','egypt','船工/尼罗河农人/制陶人/编席工/搬运工/面包师/渔民'],
  africa:['科菲/夸梅/科乔/夸库/奥卢/阿德/萨努/穆萨/科阿梅/雅库巴','阿玛/阿夸/阿杜瓦/阿贝娜/阿基瓦/阿米娜/萨拉/阿约/亚娅/法图','阿德耶米/巴洛贡/奥科罗/迪亚洛/萨诺','wrap','农人/染布工/牧人/捕鱼人/陶工/制篮人/市集商贩'],
  americaEarly:['巴拉姆/阿豪/伊察姆/基尼奇/纳乌阿/夸乌特利/托奇特利/科阿特尔','伊什切尔/伊什奇克/萨西尔/希洛嫩/索奇特尔/米娅瓦特尔/梅茨特利/基亚维特尔','玉米/雨水/河湾/白云','woven','玉米农/制陶人/织工/采集者/渔民/石匠'],
  andes:['因蒂/图帕克/瓦曼/鲁米/阿马鲁/库西/坎查','基利亚/苏玛克/西萨/丘斯卡/帕里亚/乌米娜/奇斯卡','山谷/细雨/白石','woven','梯田农人/牧人/织工/制绳人/制陶人/采集者'],
  spanish:['米格尔/路易斯/胡安/卡洛斯/迭戈/拉斐尔/罗萨里奥/何塞/塞巴斯蒂安','露西亚/玛利亚/伊内斯/卡门/安娜/克拉拉/露易莎/加布里埃拉/埃莱娜','加西亚/罗哈斯/洛佩斯/托雷斯/马丁内斯/佩雷斯/里韦拉/科尔特斯','modern','农人/司机/厨师/店员/渔民/教师/裁缝/护士'],
  north:['詹姆斯/威廉/丹尼尔/托马斯/利亚姆/本杰明/约瑟夫/马修','艾玛/艾米莉/玛格丽特/露丝/伊丽莎白/玛丽/索菲娅/安娜','史密斯/威尔逊/布朗/米勒/戴维斯/罗宾逊/安德森','modern','店员/司机/厨师/技术工/教师/工厂工人/护士/果农'],
  korea:['敏洙/在贤/成浩/东旭/俊浩/志勋/永植/相宇/炳哲/光洙/正浩/泰民/贤宇/石甫/大成/德守/斗植/万石/甲石/顺吉/成万/奉吉/敏俊/道允/时宇/俊瑞/夏俊/宇振/在民/承宪/东建/贤俊','智恩/秀珍/敏静/惠英/善美/恩惠/玉顺/英淑/美京/贞淑/恩珠/瑞妍/智媛/恩智/顺伊/粉伊/末顺/福姬/秀妍/河恩/智友/瑞允/夏恩/允瑞/多恩/彩媛/明淑/贞子/顺任/英姬','金/李/朴/崔/郑/姜/赵/尹/张/林/韩/吴/徐/申/权/黄/安/宋/柳/洪/全/高/文/梁/孙/裴/白/许/南/卢','han','稻农/渔民/陶工/木匠/织工/盐工/赶集小贩/樵夫/铁匠/挑夫'],
  eastafrica:['阿贝贝/海尔/特斯法耶/格塔丘/奥蒂诺/卡马乌/姆万吉/基普乔格/奥乔拉/伊萨亚斯/约哈内斯/穆格/基巴基/恩贡吉/瓦伊纳伊纳/奥佩卡/鲁托/穆塞韦/卡加梅/姆布古阿','阿斯特/梅塞雷特/蒂鲁内什/万吉鲁/阿基尼/纳卡托/阿特诺/扎拉/默西/伊吉/万布伊/尼亚姆布拉/阿戴/阿约/奇波/赫鲁伊/梅克德斯/洛姆/卡内姆/基莫','特斯法耶/格布雷/梅科宁/卡马乌/姆万吉/奥蒂诺/基普罗诺/奥乔拉/穆加贝/恩卡塔/奥孔/瓦玛拉/阿伯拉/德斯塔/海莱/卡伊塔/基贝特/姆巴加/尼雷尔/奥丁加','wrap','牧人/农人/咖啡农/织工/铁匠/赶集小贩/渔民/制陶人/挑水人'],
  turkish:['穆斯塔法/艾哈迈德/穆罕默德/哈桑/奥斯曼/埃姆雷/布拉克/凯末尔/阿尔斯兰/哈坎/切廷/厄梅尔/塞利姆/伊布拉欣/叶尔丹/穆拉特/巴伊拉姆/塔尔坎','艾谢/法特玛/泽伊内普/埃利夫/梅尔维/哈蒂杰/埃米内/居尔/塞维姆/艾丝拉/德米特/尤尔达/图芭/居尔泰金/菲丽兹/纳兹勒','耶尔马兹/卡亚/德米尔/沙欣/切利克/阿伊丁/厄兹蒂尔克/阿尔斯兰/多安/科奇/于尔德兹/奥兹坎/恰克尔/科尔克马兹','wrap','农人/织毯工/牧人/陶工/铜匠/面包师/驼队帮工/香料商贩'],
  russian:['伊万/德米特里/谢尔盖/阿列克谢/米哈伊尔/尼古拉/安德烈/弗拉基米尔/鲍里斯/尤里/瓦西里/彼得/亚历山大/格里高利/费奥多尔/帕维尔/列昂尼德/维克多','娜塔莎/奥尔加/伊琳娜/塔季扬娜/安娜斯塔西娅/叶卡捷琳娜/玛丽亚/斯维特兰娜/柳德米拉/加琳娜/叶莲娜/瓦莲京娜/尼娜/达里娅/克谢尼娅/阿克西尼娅','伊万诺夫/彼得罗夫/斯米尔诺夫/波波夫/索科洛夫/库兹涅佐夫/莫罗佐夫/沃尔科夫/列别杰夫/科兹洛夫/诺维科夫/费多罗夫/米哈伊洛夫/巴甫洛夫/谢苗诺夫/斯捷潘诺夫','cap','农奴/伐木工/铁匠/马车夫/织工/磨坊工/渔民/皮匠/面包师'],
  british:['约翰/威廉/托马斯/詹姆斯/乔治/亨利/理查德/爱德华/查尔斯/罗伯特/沃尔特/休/杰弗里/弗雷德里克/阿瑟/哈里/奥利弗/杰克','玛丽/伊丽莎白/安妮/简/玛格丽特/凯瑟琳/艾丽丝/萨拉/埃莉诺/艾米莉/夏洛特/艾达/弗洛伦斯/伊迪丝/露西/格蕾丝','史密斯/琼斯/威廉姆斯/布朗/泰勒/戴维斯/埃文斯/威尔逊/约翰逊/罗伯茨/沃克/赖特/汤普森/怀特/休斯/格林/霍尔/伍德','cap','佃农/磨坊工/牧羊人/制鞋匠/铁匠/裁缝/面包师/码头工/织工'],
  iberian:['胡安/何塞/安东尼奥/弗朗西斯科/曼努埃尔/佩德罗/迭戈/米格尔/路易斯/费尔南多/阿隆索/罗德里戈/哈维尔/巴勃罗/卡洛斯/哈辛托','玛丽亚/卡门/伊莎贝尔/安娜/胡安娜/伊内斯/卡塔利娜/露西亚/特蕾莎/罗莎/皮拉尔/多洛雷斯/梅塞德斯/埃尔维拉','加西亚/费尔南德斯/冈萨雷斯/罗德里格斯/洛佩斯/马丁内斯/桑切斯/佩雷斯/戈麦斯/马丁/希门尼斯/鲁伊斯/埃尔南德斯/迪亚斯/莫雷诺/阿尔瓦雷斯','cap','佃农/牧羊人/葡萄农/铁匠/裁缝/面包师/渔民/陶工'],
  italian:['朱塞佩/乔瓦尼/安东尼奥/马可/卢卡/弗朗切斯科/彼得罗/保罗/洛伦佐/亚历山德罗/安德烈亚/马泰奥/朱利奥/恩里科/卡洛/菲利波','玛丽亚/朱莉娅/索菲娅/基娅拉/弗朗切斯卡/卢恰/罗莎/安娜/埃莱奥诺拉/比安卡/卡特琳娜/伊莎贝拉/阿尔达/朱塞平娜','罗西/鲁索/费拉里/埃斯波西托/比安奇/罗马诺/科伦坡/里奇/马里尼/格雷科/布鲁诺/加洛/孔蒂/德卢卡/科斯塔/乔达诺','cap','佃农/葡萄农/石匠/铁匠/织工/面包师/渔民/陶工/羊毛工'],
  french:['让/皮埃尔/路易/米歇尔/菲利普/弗朗索瓦/雅克/亨利/安德烈/勒内/纪尧姆/尼古拉/于贝尔/埃蒂安/朱利安/马蒂厄','玛丽/让娜/凯瑟琳/伊莎贝尔/苏菲/卡米耶/玛格丽特/路易丝/安托瓦内特/克莱尔/玛蒂尔德/朱丽叶/若瑟芬/伊莲娜','马丁/贝尔纳/杜邦/迪朗/勒菲弗/莫罗/西蒙/洛朗/米歇尔/加尼耶/卢梭/布朗/吉拉尔/博纳尔/勒梅特/富尼耶','cap','佃农/葡萄农/磨坊工/铁匠/裁缝/面包师/织工/马车夫'],
  brazil:['若昂/若泽/安东尼奥/弗朗西斯科/卡洛斯/保罗/佩德罗/卢卡斯/加布里埃尔/拉斐尔/马科斯/路易斯/费利佩/蒂亚戈/达尼洛/马特乌斯','玛丽亚/安娜/弗朗西斯卡/安东尼娅/阿德里亚娜/朱莉安娜/玛西娅/费尔南达/帕特里夏/阿琳/卡米拉/布鲁娜/莱蒂西亚/拉丽莎','席尔瓦/桑托斯/奥利维拉/苏扎/罗德里格斯/费雷拉/阿尔维斯/佩雷拉/利马/戈麦斯/科斯塔/里贝罗/马丁斯/卡瓦略/阿劳若/梅洛','modern','农人/甘蔗工/咖啡农/渔民/店员/司机/厨师/裁缝'],
  vietnam:['文雄/文明/明俊/德胜/春长/光海/国宝/文安/成功/文勇/玉山/德寿/文战/友福/春福/世荣/克孝/文才','氏兰/氏梅/氏香/秋江/玉英/氏和/凤/春花/氏莲/金银/氏燕/青竹/氏翠/秋菊/氏玄/明珠','阮/陈/黎/范/黄/潘/武/邓/裴/杜/胡/吴/段/林/丁/郑','drape','稻农/渔民/编篮人/陶工/船夫/赶集小贩/织工/木匠'],
  thai:['颂猜/巴颂/索拉/阿南/差猜/威猜/通猜/他信/班汉/沙玛/巴育/颂萨/他威/甘朋/差瓦立/汶玛','玛丽/素帕/玛莉卡/甘雅/帕维/拉妲/娜帕/素达/尼帕/英拉/帕丽/婉娜/素丽/金达/萍萍','西里/差伦/本纳/通普/萨瓦特/甘塔/西那瓦/占西里/素旺/本雅/差猜旺/通塔/拉达纳/西塔','drape','稻农/渔民/编篮人/船夫/赶集小贩/织工/木匠/象夫'],
  filipino:['何塞/胡安/马里亚诺/安德烈斯/罗德里戈/马克/约翰/安东尼奥/曼努埃尔/拉蒙/费迪南/贝尼尼奥/埃米利奥/弗朗西斯科/维森特/阿波利纳里奥','玛丽亚/罗莎/卡门/克里斯蒂娜/安娜/玛丽/科拉松/格洛丽亚/特蕾西塔/莉萨/梅/约瑟芬/内妮/米拉','桑托斯/雷耶斯/克鲁斯/巴蒂斯塔/奥坎波/门多萨/加西亚/托雷斯/德拉克鲁斯/阿基诺/马科斯/拉莫斯/弗洛雷斯/维拉/卡斯蒂略/纳瓦罗','drape','稻农/渔民/编篮人/船夫/赶集小贩/椰农/木匠/裁缝'],
  southasiaMuslim:['穆罕默德/阿里/艾哈迈德/伊姆兰/法鲁克/哈米德/拉希德/阿卜杜勒/卡里姆/努尔/扎法尔/阿米尔/赛义德/伊尔凡/纳维德/塔里克/哈桑/乌斯曼','法蒂玛/艾莎/赛玛/纳斯琳/拉齐娅/沙巴娜/鲁克萨娜/萨尔玛/扎希达/马丽娅姆/努斯拉特/塔斯林/菲尔多斯/希琳/纳迪娅/萨迪娅','汗/阿里/谢赫/乔杜里/拉希德/侯赛因/马利克/艾哈迈德/拉赫曼/卡齐/米尔扎/巴特/布托/伊斯兰/卡比尔/阿夫里迪','drape','农人/织工/陶工/牧人/香料商贩/铁匠/船夫/裁缝'],
  ocean:['塔内/拉基/马努/塔瓦/特阿里基/马伊/塔维/库佩','莫阿娜/特阿罗哈/阿罗哈/玛拉玛/阿塔/海妮/蕾阿/玛纳','南风/海鸟/白浪/繁星','woven','捕鱼人/采集者/编席人/独木舟匠/种植者'],
};
const NAME_ADDITIONS=new Map(`japan|健太/健一/修一/清志/清太/庄吉/寅吉/定次郎/茂吉/源助/友吉/正夫/宏/信夫/一平/直人/洋介/诚/稔/义男/武志/仁/浩二/春夫/雅人/胜次/光男/吉郎/嘉一/文太/宗吉/新太/庄助/次平/长吉/银次|千代子/富美/登美/房子/节子/八重/阿竹/静江/鹤子/绫子/咲/时江/芳子/千春/初江/美代/清/百合/早苗/惠/信子/秋子/冬子/阿绢/阿染/阿雪/阿鹭/阿藤/阿常/阿绫/阿叶/阿鹤|铃木/渡边/伊藤/中村/斋藤/山田/佐佐木/山口/松本/木村/林/清水/山崎/森/阿部/池田/桥本/石川/前田/藤田/冈田/长谷川/村上/近藤/坂本/远藤/青木/藤井/西村/福田/太田/三浦/竹内/中岛/小川/高田/宫本/平野/星野/黑田/东野/山下/岛田/水野/小野/大野
india|阿肖克/维克拉姆/钱德拉/帕万/阿尔琼/卡兰/拉詹/苏里亚/拉梅什/马赫什/克里希纳/维奈/贾亚/巴斯卡尔/拉古/莫汉/卡皮尔/纳文/尼拉杰/桑贾伊/拉凯什/巴拉特/萨钦/西达尔特/普拉卡什/希夫/纳拉扬/格文德/达摩达尔/帕塔布|萨维特丽/阿努帕玛/迪帕/吉塔/塔拉/安贾莉/妮莎/罗希妮/苏妮塔/阿尔蒂/帕尔瓦蒂/迦耶特丽/拉迪卡/拉丽塔/乌莎/雷努卡/萨罗贾/拉克希米/尼鲁帕玛/卡吉尔/纳莉妮/桑吉塔/普莉娅/科马尔/马杜/蒂普蒂/普娜姆/希玛/沙希/阿帕尔娜|辛格/普拉萨德/班纳吉/穆克吉/查特吉/博斯/罗伊/戈什/乔杜里/德赛/帕特尔/梅塔/沙阿/乔希/奈尔/雷迪/拉纳/萨克塞纳/提瓦里/潘迪/特里帕蒂/萨哈/瓦尔马/阿加瓦尔/索尼/达万/杜贝/钱德拉/帕尔/巴特/比斯瓦斯/巴苏/戈帕尔/米什拉
tamil|拉曼/苏布拉马尼/卡尔提克/森蒂尔/阿拉甘/穆鲁甘/卡蒂雷桑/维韦克/阿南坦/马尼/戈文丹/坦加拉杰/阿里武/乌达亚/巴拉/阿肖甘/伊兰科/阿拉温丹/佩鲁马尔/维拉萨米|阿比拉米/安达尔/帕瓦伊/玛杜米塔/伊妮雅/库穆达/莉拉/卡纳吉/泰纳莫莉/玛尼梅加莱/莫莉/瓦迪武/罗哈妮/扬妮/赛尔瓦妮/穆迪拉西/阿穆塔/维贾亚/帕瓦娜/普妮塔|拉曼/塞尔万/穆鲁甘/纳塔拉詹/拉詹/苏布拉马尼/维拉潘/萨米纳坦/甘地桑/坦加韦尔/马尼卡姆/桑卡兰/钱德兰/瓦苏德万/帕拉尼萨米/拉贾戈帕尔/帕提班/帕拉尼阿潘
indoModern|维迪/德维安/阿古斯/哈迪/苏里亚/法查尔/法兹里/拉赫马特/尤素夫/萨利姆/亨德拉/班邦/埃科/维万/艾哈迈德/伊尔凡/迪马斯/古纳万/拉姆丹/尤迪/安德里/卢克曼/达尼/阿克巴|拉赫玛/妮萨/萨尔玛/西蒂/伊卡/丽斯塔/诺维/普特丽/恩达/英妲/阿妮莎/尤妮/尤莉娅/娜迪娅/伊达/梅兰蒂/尤维塔/里斯玛/维娜/妮娅/维蒂/拉蒂/卡蒂卡/阿德莉娜|普拉塔玛/努格拉哈/库斯马/普拉博沃/维博沃/哈迪安托/苏桑托/拉哈约/哈亚特/古纳万/乌塔马/阿迪亚/维多多/普尔诺莫/维纳塔/维拉万/潘格斯图/菲特里/乌塔米/塞蒂亚万/阿古斯蒂安/普尔巴/普尔纳马/德维
southeast|索克/蒙/洛/维猜/披耶/素拉/坤猜/颂猜/玛尼/达拉/苏湾/銮/占提/阿塔/苏曼/达图/苏提/古奈/蓬拉/班亚|玛丽/素丽/芭达/娜拉/索帕/布萨/诺拉/妮拉/占帕/班迪/苏妮/萨尼/维妮/玛莱/苏万娜/达妮/利拉/蒂拉/班妲/苏达|棕榈湾/雨后谷/椰树村/河上渡口/金稻坡/雾谷/莲塘/东河村/白沙洲/山脚村/竹林寨/芒果园/银叶坡/清水岸/南港/东岸/渔网村/芦苇湾/绿田/山雨
iran|阿扎特/阿尔沙克/贝赫拉姆/阿拉什/纳里曼/罗斯塔姆/达里安/凯霍斯鲁/凯卡乌斯/霍斯鲁/博尔佐伊/格尔沙斯普/萨姆/扎尔/伊斯凡迪亚尔/帕巴格/帕尔斯/米尔班/法里博尔兹/巴赫曼|戈尔杜耶/迪娜格/阿塔班努/法兰吉斯/古尔达法丽德/塔赫米娜/霍姆娅/布兰/阿扎尔米多赫特/帕丽卓/古尔沙赫/迪尔娅/苏珊/纳希德/法兰吉丝/米赫兰吉兹/赛塔蕾/米娜/罗克莎娜/沙赫巴努|米赫兰/苏伦/卡伦/达比尔/帕尔斯人/山口人/东谷人/赫卡尼亚人/西河人/帕提亚人/石渠人/高地人/驿道边/丝路人/麦地人/雪山谷/枣园人
persian|阿米尔/哈桑/礼萨/贾瓦德/阿里礼萨/法尔赞/佩曼/帕尔萨/达里尤什/阿什坎/卡姆兰/费里敦/沙欣/纳维德/拉明/法尔希德/阿尔曼/莫森/阿夫辛/沙普尔/索赫拉布/拉赫曼/阿卜杜拉/穆罕默德/马哈茂德|纳尔吉丝/沙赫尔扎德/法蒂玛/哈尼耶/佐赫拉/帕万内/罗娅/索玛娅/阿扎德/法尔扎娜/达莉娅/阿芙莎奈/帕丽娜兹/内达/纳希德/芭哈蕾/西敏/玛赫莎/古丽/蕾哈内/比塔/梅利卡/阿祖/法伊泽|侯赛因扎德/阿巴西/马赫达维/伊斯梅利/塔巴塔巴伊/贾法里/穆萨维/拉马扎尼/巴赫蒂亚里/贾利利/纳贾菲/艾哈迈迪/雷扎伊/萨法里/哈希米/扎雷/扎德/沙里菲/莫拉迪/穆罕默迪/阿德利/萨迪吉/纳德里
swahili|姆维尼/萨义德/贾比尔/哈吉/阿卜杜拉/巴拉卡/拉希迪/拉贾布/阿卜杜勒/苏莱曼/奥斯曼/姆巴拉克/扎基/塔里克/扎伊德/亚辛/巴卡里/萨米/奥马里/萨利姆/乌马里|雷赫玛/内玛/瓦尔达/娜迪拉/萨比娜/布希拉/菲尔达乌丝/朱玛娜/祖赫拉/赛达/茹凯亚/萨尔玛/迪娜/阿姆拉/萨菲亚/哈迪娅/娜吉玛/萨布里娜/哈比巴/琳达|谢赫/马布鲁克/哈米斯/奥马里/阿卜迪/萨义迪/哈马迪/祖贝里/萨利姆/穆巴拉克/马瓦利/拉希迪/贾马利/巴卡里/奥斯曼/马苏迪/卡拉马/姆卡帕/哈鲁尼/姆温多
nileLate|阿基拉斯/季米特里奥斯/阿波罗尼奥斯/狄奥斯库罗斯/赫耳墨斯/菲拉蒙/尤多罗斯/皮洛斯/忒翁/帕福努提奥斯/赫利奥多罗斯/奥里翁/欧克利德/墨南德/尼卡诺尔/阿明塔斯/伊西多尔/索塔斯/马里诺斯/约安尼斯|克娄狄娅/安菲忒娅/伊西多拉/塔西翁/克丽托/索特莉娅/赫耳弥奥涅/狄迪墨/阿斯克勒庇娅/伊瑞妮/赫利俄多拉/泽诺比娅/欧律狄刻/阿尔西诺厄/尼卡瑞忒/忒娥多拉/尤菲米娅/卡莉丝忒/阿波罗尼娅/马尔基娅|河湾人/渡口人/亚历山大里亚人/北岸人/奥克西林库斯人/谷仓户/棕榈岸/沙洲人/捕鱼户/西岸人/陶院户/东市人/海门人/白沙岸/石桥户/谷渠人/灯塔边/榕荫里
westAncient|阿比拉姆/阿比苏/阿希塔布/伊什塔尔丁/纳丁/贝勒乌苏尔/舒鲁马/伊里布/萨马什/阿舒尔/西努赫/扎吉吉/舒伊利舒/塔拉姆/达甘/亚迪努/哈尼什/萨拉鲁/乌尔南穆/纳姆塔尔/萨贡/拉巴希/扎库/塔里布/巴尼/伊鲁苏/萨迪/古杜/卡鲁|阿拉特/贝尔蒂娅/阿比什蒂/阿玛吉娜/乌布拉/达姆琪娜/塔丽塔/亚拉娅/沙拉/努伽/伊鲁莎/穆比拉特/兰姆阿尼/塔米娅/阿马希/阿迪姆/西拉娅/艾亚娜/巴乌/尼娜娅/拉姆娅/伊什哈拉|南渠人/陶户之家/芦苇渡/牧羊人家/盐道边/木梁巷/枣园户/城西人/河湾人/砖窑户/谷仓人/南门户/芦席人/石阶户/东岸人/井边人/旧城人/泥塔人/长渠人/渡桥户/织坊人
west|阿卜杜拉/萨义德/法伊萨尔/阿卜杜勒拉赫曼/哈姆扎/奥斯曼/萨巴赫/巴希尔/祖海尔/纳比勒/马哈茂德/哈立姆/哈鲁恩/尤尼斯/扎卡里亚/萨米尔/瓦利德/纳赛尔/哈比卜/贾比尔/阿巴斯/哈基姆/马万/拉希德/优努斯/塔里克/伊德里斯/卡西姆|拉妮娅/丽姆/努尔/萨娜/马纳尔/萨菲娅/玛莉卡/阿米拉/萨米拉/拉希达/瑞玛/哈比芭/海法/穆妮拉/阿迪莱/丽玛/萨哈尔/赫巴/达莉娅/拉赫玛/娜瓦尔/扎赫拉/拉蒂法/拉玛/哈拉/娜吉娅/苏阿德/芭丝玛|阿里/赛义德/祖海尔/哈立德/易卜拉欣/法里德/奥马尔/阿卜杜拉/哈鲁恩/纳赛尔/祖贝尔/瓦利德/雅各布/扎卡里亚/奥斯曼/拉希德/阿明/努尔/卡里姆/卡西姆/苏莱曼/哈姆扎/阿萨德/马赫迪/贾比尔/亚辛/拉曼/哈基姆/伊德里斯/哈菲兹
mediterranean|奥卢斯/德基穆斯/塞克斯图斯/奎图斯/普布利乌斯/提比略/瓦罗/盖尔曼/波利比乌斯/德米特里奥斯/克莱奥墨涅斯/泰奥多罗斯/尼科劳斯/奥勒留/塞维鲁斯/格拉库斯/卢菲努斯/诺尼乌斯/卡托/马鲁斯/阿盖乌斯/庞培/伊里涅乌斯/利西马科斯/阿加托斯|克劳狄娅/科尔内利娅/瓦莱里娅/塞维拉/玛尔琪娅/特蕾娅/普布莉娅/卢琪娅/维比娅/普里斯卡/伊瑞涅/克莱奥/阿斯帕西娅/忒娥多拉/安提戈涅/阿尔西诺厄/卡莉斯托/黛米特拉/泽诺比娅/娜伊丝/欧多拉/蓓萝/安东妮娅/普拉西狄娅|尤利乌斯/塞尔维利乌斯/安东尼乌斯/奥克塔维乌斯/克劳狄乌斯/埃米利乌斯/曼利乌斯/梅特鲁斯/卢基利乌斯/安涅乌斯/韦图里乌斯/萨尔维乌斯/波尔基乌斯/维比乌斯/赫拉克利德/尼科马库斯/阿波罗多罗斯/阿提卡人/山城人/克里特人/港口人/洛克里人
europe|艾蒂安/米歇尔/皮埃尔/路易/卢卡/尼科洛/乔瓦尼/阿尔贝托/托尔斯滕/奥拉夫/雅各/安东/帕维尔/谢尔盖/米哈伊尔/扬内克/米洛什/约瑟夫/海因里希/弗里德里希/奥托/恩斯特/菲利普/康拉德/埃米尔/奥斯卡/亚瑟/罗伯特/乔治/埃德蒙/西蒙/埃利亚斯/雨果/格雷戈尔/鲁道夫/阿尔诺/伊萨克/古斯塔夫/威廉/艾伯特|埃莉诺/艾格尼丝/伊达/尤利娅/卡罗琳/塞西尔/萝莎莉/路易莎/伊莎贝尔/布丽吉特/马格达莱娜/安东尼娅/伊丽娜/维拉/娜佳/奥尔加/伊莉娅/尤迪特/阿德莱德/卡特琳/埃尔莎/格蕾特/露西娅/特蕾莎/维多利亚/简/奥黛丽/露丝/艾娃/伊莲/克拉拉/伊迪丝/娜塔莉/伊冯娜/诺拉/米娜/塞西莉娅/阿尔玛/路易丝|布朗/沃克/库珀/贝内特/克拉克/威廉斯/哈里斯/摩尔/刘易斯/杜朗/勒鲁瓦/佩蒂/莫罗/卢梭/加尼耶/拉科斯特/韦伯/瓦格纳/霍夫曼/施奈德/舒尔茨/科赫/鲍尔/迈尔/鲁索/罗西/马里诺/罗马诺/科斯塔/贝利尼/孔蒂/贝尔蒂/沃伊切赫/科瓦尔斯基/泽林斯基/瓦西里耶夫/彼得罗夫/伊万诺夫/斯米尔诺夫/洛伦岑/拉尔森/安德森/林德/尼尔森/扬森/梅耶尔/德弗里斯/范戴克/斯文松/埃里克松/穆勒/戈尔斯基/贝格/费舍/卡尔松/布鲁克纳/博伊尔/马伦
egypt|伊姆霍特普/哈普/哈艾姆瓦塞/帕塞尔/拉摩斯/帕内杰姆/乌杰哈托/卡伊/尼塞苏/图提摩斯/佩皮/奈赫西/佩涅布/梅鲁/门凯/阿蒙埃姆哈特/帕迪阿蒙/佩特奥西里斯/帕舍杜/图提/赫里霍尔/伊普伊/安凯夫/门图霍特普|萨特阿蒙/穆特诺杰梅特/塔奈赫梅特/塔塞瑞特/赫特菲尔丝/凯佩西特/伊妮娅/塔穆特/塔娜丝/塔乌赛尔/梅瑞特阿蒙/森涅布/伊泰特/海努特塔维/贝克塔蒙/塔拜凯特/塔舒/玛雅/蒂亚/穆特霍特普|南渠人/渡口人/芦苇塘/磨房户/麦场人/水渠边/陶窑户/棕榈地/北田户/西村人/驳船家/谷仓边/东岸人/河岛人/石阶户/矮屋村/长坡户/尼罗河南岸/河堤人/西港
africa|阿约德勒/巴巴通德/阿金/阿德巴约/奥贡/阿金拉德/奥拉瓦莱/科瓦米/夸西/科瓦库/科乔/塞库/马马杜/苏莱曼/阿马杜/萨利夫/巴卡里/拉明/穆萨/阿杜/夸比纳/夸梅纳/阿德昆勒/凯因德/泰沃/科拉/代伊/阿达马/图雷|阿贝米/阿约米德/博拉/博塞/叶通德/阿德托昆博/阿黛/莫伦尼凯/阿尤米/伊耶/阿基娅/阿科苏阿/阿菲娅/阿弗娅/阿吉奥娅/米娜塔/库姆巴/马丽亚玛/法蒂/宾图/艾萨塔/阿米纳塔/纳菲萨/娅辛/胡利娅/阿达娅/法图玛/阿德奥拉|奥卢瓦莱/阿金托拉/阿德巴约/阿德昆勒/奥科耶/恩沃苏/奥科夫/奥比/阿布巴卡尔/恩迪亚耶/凯塔/西塞/科内/特拉奥雷/库利巴利/卡马拉/巴/索乌/法耶/博阿滕/门萨/奥乌苏/奥塞/阿多/阿萨莫阿/阿杰曼/恩克鲁玛/阿克拉西/奥科福/丹夸
americaEarly|卡纳尔/阿卡尔/恰克/萨克/卡维尔/阿温/埃克/阿哈乌/帕卡尔/乌卡纳尔/卡维尔查克/哈萨乌/亚什/伊赫/奥塞洛特尔/夸乌特莫克/奥林/特佩乌/特拉洛克/尤卡特尔/阿卡特尔/索洛特尔/特拉科特尔/托纳提乌/伊茨特利|伊什塔布/娜阿尔/伊什卡亚/萨克妮克/伊莎兹/伊什查克/伊什卡维尔/伊什阿温/纳伊/萨西尔哈/奇马尔玛/奇瓦/伊兹塔/米斯特利/伊特萨/科约尔/阿亚乌特尔/查尔奇/夸乌什/纳耶莉/萨卡特尔/夸特莉库/阿措西|石阶/雨林边/盐湖岸/白花谷/西玉米坡/赤土/鹿径/清泉湾/蓝鸟/薄雾岭/绿羽/蜂房/晒谷地/东水泽/旧石路/山门/乌云/雁阵/羽冠/豹影/玉溪/墨岩/棕榈谷
andes|瓦伊纳/帕查克/孔多尔/帕查/楚基/皮斯科/万卡/马尤/科查/楚利/安卡/卡里/丘奇/康多里/坦博/查斯基/温图尔/亚瓦尔/曼科/威拉科查/阿塔瓦尔/萨里/塔里/阿查|科丽/楚斯皮/米斯基/阿利娅/伊玛/奎拉娅/莎拉/帕查娅/苏里/基丘/卡丽娅/米娜/乌尔皮/瓦伊塔/阿利亚娅/科察/图伊娅/奇斯卡娅/纳伊拉/瓦里/卡拉/萨伊丽/库伊莉|高谷/青坡/南梯田/羊驼路/雪山脚/盐田/东石桥/麦色坡/云隘/赤岭/崖边村/石屋/鹰谷/石渠/芦苇坡/雨后山谷/北河湾/青石/草坡/松石/山涧/石阶/冰泉
spanish|马特奥/马丁/佩德罗/安东尼奥/曼努埃尔/弗朗西斯科/加布里埃尔/阿尔瓦罗/伊格纳西奥/劳尔/费尔南多/埃米利奥/埃斯特班/赫苏斯/哈维尔/马科斯/塞尔希奥/丹尼尔/路西亚诺/圣地亚哥/阿德里安/冈萨洛/吉列尔莫/安德烈斯/莱昂/胡里奥/尼古拉斯/恩里克/奥斯卡/费利佩/维克托|伊莎贝尔/罗莎/路易莎/伊娃/阿德拉/瓦莱丽娅/安德烈娅/娜塔莉娅/罗萨莉娅/帕乌拉/何塞菲娜/布兰卡/特蕾莎/帕特里夏/阿莉西亚/卡塔莉娜/洛拉/伊雷妮/阿玛莉娅/塞西莉娅/艾米莉娅/莱奥诺尔/洛雷娜/莱蒂西娅/玛丽亚娜/格拉谢拉/多洛雷丝/弗洛伦西娅/露贝卡/埃斯梅拉达|冈萨雷斯/桑切斯/罗德里格斯/埃尔南德斯/费尔南德斯/希门尼斯/莫雷诺/罗梅罗/阿尔瓦雷斯/鲁伊斯/纳瓦罗/拉米雷斯/苏亚雷斯/穆尼奥斯/奥尔特加/德尔加多/卡斯蒂略/莫拉莱斯/格雷罗/努涅斯/莫利纳/埃雷拉/门多萨/巴尔加斯/卡斯特罗/维加/塞拉诺/卡布雷拉/罗哈斯/马林/罗萨莱斯/阿科斯塔/索托/罗萨斯/贝拉斯克斯/比利亚/萨拉萨尔/蒙特罗
north|亨利/爱德华/查尔斯/乔治/亚历山大/约翰/杰克/亨特/伊桑/利奥/塞缪尔/诺亚/卢卡斯/迈克尔/安德鲁/克里斯托弗/乔纳森/大卫/卢克/乔舒亚/内森/罗伯特/奥利弗/菲利普/保罗/亨德森/卡尔/亚伦/卡梅伦/路易斯/加布里埃尔/杰里米/塞巴斯蒂安/哈里/艾萨克/瑞安|凯瑟琳/格蕾丝/艾丽丝/简/玛蒂尔达/克莱尔/伊迪丝/诺拉/夏洛特/米娅/奥利维娅/艾娃/梅根/艾琳/安妮/塞西莉亚/露西/艾芙琳/伊莎贝拉/萨拉/乔安娜/海伦/丽贝卡/薇奥拉/萝丝/茱莉娅/塔拉/菲奥娜/埃莉诺/奥黛丽/多萝西/维多利亚/艾莉森/莱拉/茱恩/朱迪/蒂娜|琼斯/约翰逊/威廉姆斯/贝克/泰勒/沃克/怀特/刘易斯/李/霍尔/艾伦/扬/格林/金/赖特/斯科特/特纳/哈里斯/格雷/罗斯/摩根/库珀/彼得森/费舍尔/伍德/伯恩斯/沃德/菲利普斯/沃森/贝内特/科林斯/普莱斯/里德/布鲁克斯/凯利/桑德斯/科尔/福斯特/詹金斯/鲍威尔/佩里/朗/帕克/福特/海斯/博伊德/汉密尔顿/奥尼尔/麦克唐纳/贝尔/坎贝尔/格雷厄姆
ocean|赫米/塔伊/鲁阿/里基/卡伊/纳陶/泰阿/劳鲁/毛伊/佩卡/洛阿/纳里/科阿/法纳/塔穆/库卡/拉尼/普阿/凯卢阿/乌阿/塔伊里/马鲁/哈鲁/哈纳/奥罗/瓦伊/霍努|利娅/莫阿/纳娅/希内/阿妮/纳尼/阿诺/奥拉/泰玛/卡拉/西娜/阿洛菲/玛赫/阿劳/帕娅/乌里/欧内/卡拉娅/玛拉/丽妮/卡梅亚/玛伊/海娅/莱奥/哈伊/梅莉娅/海拉|南礁/海风/潮岸/海鸟湾/远帆/椰影/星潮/珊瑚滩/盐石/北湾/白浪崖/双礁/潮歌/赤沙/蓝礁/椰叶村/风洞/雨涌/星港/晨潮/岛背/礁石湾/沙舟/水鸟角/贝壳径`.split('\n').map(line=>{
  const [key,...lists]=line.split('|');
  return [key,lists.map(tokens)];
}));
const combineNames=(first,last,join='')=>tokens(first).flatMap(a=>tokens(last).filter(b=>a!==b).map(b=>a+join+b));
const CHINESE_SURNAMES=tokens('孙/胡/朱/马/罗/郑/梁/宋/谢/唐/许/韩/邓/曹/彭/曾/萧/田/董/袁/潘/于/蒋/蔡/余/杜/叶/程/魏/苏/吕/丁/任/卢/姜/崔/谭/廖/范/汪/陆/金/石/姚/邵/戴/夏/韦/贾/邱/白/方/侯/孟/龚/邢/万/尹/易/常/武/乔/贺/赖/文/施/齐/欧阳/司马');
const CHINESE_NAME_PARTS={
  chinaEarly:[
    ['昌/羽/成/武/启/丰/吉/安/季/平/昶/稷/仲/侯/勇/言/辛/齐/敖/苍/彭/骧/安/昌/午/丁/元/石/公/让/良/仪/修/戎/朔/和/永/福/简/商/谷/望/承/奚/牧/成/遂/康/喜/云/定/炎','伯/仲/季/叔/公/元/子','昌/安/和/吉/成/良/定/羽/谷/丰/云/修/平'],
    ['姬/姜/瑶/兰/婉/宁/桑/辛/芷/妤/玉/妍/琴/梅/蕙/桃/杏/芝/娴/茹/蓉/娟/华/素/静/竹/莲/云/清/黛/媛/仪/昭/和/婕/圆/茵/春/夏/秋/冬/燕/颜/娥/薇/珠/秀/巧/宜/安','兰/玉/素/清/小/文/季','桑/宁/华/秀/兰/竹/云/春/静/珠/妍/婉/芝'],
  ],
  chinaImperial:[
    ['','明/景/文/德/元/子/世/庆/安/仲/伯/守/彦/承/永/思/怀/正/允/惟/志/清/道/宗/立/继/维/光/良/茂/敬/友/有/从/希/崇/克/载/延/兴','远/和/安/宁/明/成/善/义/文/平/泰/修/林/松/柏/泉/山/彦/清/达/信/庆/康/贤/礼/章/民/仁/德/志/行/正/直/功/福/富/寿/荣/良/玉/春/惠/乐/谦/望/立/业/方/同/宽/实/深/新/显/学/济/川/定'],
    ['','玉/素/静/清/春/秋/小/阿/碧/桂/云/月/翠/兰/秀/瑞/映/宝/绣/巧/淑/香/采/芸/柔/锦/新/金/惠/珍/银/红/晓/丹/雪/海/紫/绮/绫/婉','月/娘/英/莲/桃/珠/梅/荷/禾/香/娥/兰/绣/菊/萍/云/春/秋/芳/华/芬/秀/霞/巧/兰/芝/玉/桂/玲/静/青/柔/意/明/容/仪/惠/龄/叶/果/菱/蓉/燕/芷'],
  ],
  chinaModern:[
    ['','建/志/子/文/明/永/浩/海/嘉/立/国/伟/兴/泽/宇/书/思/启/承/俊/德/向/光/康/瑞/荣/宏/强/振/正/家/远/昊/景/晨/晓/华/冠/新/东/旭/松/云','国/远/航/民/泽/宇/安/然/成/平/乐/新/峰/伟/华/坤/强/林/松/博/杰/铭/瑜/皓/轩/辰/军/栋/辉/阳/志/明/松/洋/帆/宁/凯/昱/谦/阳/磊/哲/彬/清/康/川/祥/凡/勇/良/仁/恒/昕/昊/超/腾'],
    ['','雨/晓/丽/秋/思/佳/欣/子/文/慧/静/玉/芳/梦/若/可/宁/清/诗/婉/芷/舒/语/含/怡/雪/明/心/慕/佩/书/嘉/沐/锦/晨/小/悦/依/梓/瑾/星/婧/钰','桐/梅/华/萍/宁/怡/悦/涵/静/薇/珍/敏/芬/颖/慧/淇/岚/雯/蕊/晴/雨/瑶/菲/兰/琳/琪/媛/雅/洁/婧/敏/萱/瑾/媛/珊/韵/希/萌/玲/欣/可/夏/然/琦/倩/彤/燕/霞/妍/姗/曼/乐/笑/芮/歆'],
  ],
};
const EARLY_BYS=combineNames('赤/白/青/灰/远/冷/暖/斜/浅/深/薄/晚/晨/长/矮/静/南/北/东/西/野/初/细/旧/新','石/风/雨/溪/羽/砂/雾/星/原/松/枝/崖/坡/湾/鹭/雀/浪/谷/岸/云/火/林');
const EARLY_FIRST=[
  combineNames('阿/纳/伊/乌/桑/塔/洛/哈/米/卡/安/苏/达/库/图/巴/玛/多/亚/帕/格/布/诺/拉/努/奥/雅/兰/姆/凯/尤/吉/蒙/陶/扎/古','卡/鲁/塔/安/罗/努/姆/克/瓦/蒙/勒/托/奎/坦/昆/都/凯/图/格/科/森/木/克安/罗克/库达/西/纳/达/穆/拉'),
  combineNames('伊/娜/乌/阿/艾/米/苏/塔/玛/拉/妮/露/达/茉/安/卡/雅/丽/夏/尤/莉/娅/莎/洛/梅/茵/珂/琪/希/萨/芙/爱','拉/娜/玛/沙/纳/卡/安/娅/露/莉/露亚/琪/莎/琳/尼/希/妮/雅/妲/阿/娅拉/兰/米/雅娜/拉米/薇/西/达/伊娜/夏'),
];
const NAME_POOLS=Object.fromEntries(Object.entries(PROFILES).map(([key,[male,woman,family]])=>{
  const base=[male,woman,family].map(tokens);
  const additions=NAME_ADDITIONS.get(key)??[[],[],[]];
  const expanded=base.map((list,i)=>list.concat(additions[i]));
  if(key==='early'){
    expanded[0].push(...EARLY_FIRST[0]);
    expanded[1].push(...EARLY_FIRST[1]);
    expanded[2].push(...EARLY_BYS);
  }
  if(CHINESE_NAME_PARTS[key]){
    CHINESE_NAME_PARTS[key].forEach(([single,first,last],i)=>{
      if(single)expanded[i].push(...tokens(single));
      expanded[i].push(...combineNames(first,last));
    });
    expanded[2].push(...CHINESE_SURNAMES);
  }
  return [key,expanded.map(list=>[...new Set(list)])];
}));
const SURNAME_PROFILES=new Set(['turkish','russian','british','iberian','italian','french','brazil','thai','filipino','southasiaMuslim','eastafrica','europe','west','india','africa','indoModern','mediterranean','spanish','north','persian','swahili']);
const calendar = year => year < 1 ? `公元前${1-year}年` : `公元${year}年`;
// Splits the broad cultures into the peoples who live there. Uses its own draw (extra), so nothing else about a person changes.
function nationalProfile(profile,region,year,extra){
  const {key,place}=profile,x=extra();
  if(key==='early')return region==='东非'&&year>=1000?{key:'eastafrica',place}:profile;
  if(region==='东亚'&&key.startsWith('china')&&year>-300&&x<.055)return {key:'korea',place:'朝鲜半岛'};
  if(key==='europe'){
    if(place==='不列颠群岛')return {key:'british',place};
    if(place==='伊比利亚半岛')return {key:'iberian',place};
    if(place==='东欧平原')return {key:'russian',place};
    if(x<.22)return {key:'italian',place:'意大利半岛'};
    if(x<.46)return {key:'french',place:'法兰西'};
    return profile;
  }
  if(key==='spanish'&&place==='南美大西洋沿岸')return {key:'brazil',place};
  if(key==='west'&&year>=1100&&x<.3)return {key:'turkish',place:'安纳托利亚'};
  if((key==='southeast'||key==='indoModern')&&year>=900){
    if(place==='中南半岛')return {key:'vietnam',place};
    if(place==='湄公河流域')return {key:'thai',place};
    if(year>=1600&&x<.4)return {key:'filipino',place:'菲律宾群岛'};
  }
  if(key==='india'&&year>=1200&&x<.32)return {key:'southasiaMuslim',place};
  return profile;
}
function culturalProfile(region, year, rng){
  if(year < -3199) return {key:'early', place:region};
  switch(region){
    case '东亚': {
      if(year > 600 && rng() < .09) return {key:'japan',place:'日本列岛'};
      const key = year < 500 ? 'chinaEarly' : year < 1949 ? 'chinaImperial' : 'chinaModern';
      return {key, place:pick(tokens('黄河流域/长江流域/关中/江淮/川盆地/珠江流域'),rng).replace('川盆地','四川盆地')};
    }
    case '南亚': {
      if(year < -1500) return {key:'early',place:pick(tokens('印度河流域/恒河平原/德干高原'),rng)};
      if(year >= -300 && rng()<.22) return {key:'tamil',place:pick(tokens('南印度沿岸/德干高原南缘'),rng)};
      return {key:'india',place:pick(tokens('恒河平原/印度河流域/德干高原'),rng)};
    }
    case '西亚': {
      if(year >= -750 && rng()<.28) return {key:year<650?'iran':'persian',place:'伊朗高原'};
      if(year < -200) return {key:'westAncient',place:'两河流域'};
      if(year < 650) return rng()<.42?{key:'iran',place:'两河流域'}:{key:'mediterranean',place:pick(tokens('安纳托利亚/黎凡特'),rng)};
      return {key:'west',place:pick(tokens('两河流域/阿拉伯半岛/黎凡特'),rng)};
    }
    case '欧洲': return {key:year < -900 ? 'early' : year < 500 ? 'mediterranean' : 'europe',place:pick(year < 500 ? tokens('地中海北岸/巴尔干半岛/意大利半岛') : tokens('莱茵河流域/伊比利亚半岛/中欧平原/多瑙河流域/不列颠群岛/东欧平原'),rng)};
    case '北非': return {key:year < -3100 ? 'early' : year < -300 ? 'egypt' : year < 640 ? 'nileLate' : 'west',place:year < 640 ? '尼罗河流域' : pick(tokens('尼罗河流域/马格里布'),rng)};
    case '东非': return year > 950 && rng()<.32 ? {key:'swahili',place:'东非沿岸'} : {key:'early',place:pick(tokens('东非大湖区/东非高原'),rng)};
    case '西非': return {key:year < 300 ? 'early' : 'africa',place:pick(tokens('尼日尔河流域/西非草原/几内亚湾沿岸'),rng)};
    case '东南亚': return {key:year < 500 ? 'early' : year < 1940 ? 'southeast' : 'indoModern',place:pick(tokens('中南半岛/湄公河流域/马来群岛'),rng)};
    case '美洲': {
      if(year < -1500) return {key:'early',place:pick(tokens('中美洲/安第斯山地/北美大陆'),rng)};
      if(year < 1500) return rng()<.54 ? {key:'americaEarly',place:year < 1300 ? '中美洲' : '墨西哥高原'} : {key:'andes',place:'安第斯山地'};
      if(year < 1620 || rng()<.74) return {key:'spanish',place:pick(tokens('墨西哥高原/中美洲/加勒比海沿岸/安第斯山地/南美大西洋沿岸'),rng)};
      return {key:'north',place:pick(tokens('北美东岸/北美内陆/北美西岸'),rng)};
    }
    default: return {key:year < 1000 ? 'early' : year < 1800 || rng()<.46 ? 'ocean' : 'north',place:year < 1000 ? '大洋洲' : pick(tokens('澳洲东岸/波利尼西亚群岛/南太平洋沿岸'),rng)};
  }
}
function profileName(profile,female,year,rng,id){return registerLatinName(profileNameBase(profile,female,year,rng,id),profile.key);}
function profileNameBase(profile,female,year,rng,id){
  const key=profile.key;
  const [male,woman,family]=NAME_POOLS[key],givenPool=female?woman:male;
  // Keep the same birth and lifespan random sequence as existing character IDs.
  const given=pick(givenPool,rng),suffix=pick(family,rng);
  const variant=randomFor(id,0x3c3ae271);
  if(key.startsWith('china')||key==='korea'||key==='vietnam')return suffix+given;
  if(key==='russian'&&female)return given+'·'+(suffix.endsWith('夫')?suffix.slice(0,-1)+'娃':suffix);
  if(key==='japan')return year<1875&&rng()<.8?given+'·'+suffix:suffix+given;
  if(key==='early'){
    const informal=year>=-3199||rng()<.55;
    return informal&&variant()<.08?given:suffix+'·'+given;
  }
  if(key==='west'&&year>650&&year<1860&&rng()<.57)return given+(female?'·宾特·':'·本·')+suffix.split('·').at(-1);
  const formal=SURNAME_PROFILES.has(key)&&(year>1500||rng()<.37);
  if(formal&&year>=1650&&['europe','spanish','north'].includes(key)&&variant()<.42){
    const second=pick(givenPool,variant);
    if(second!==given)return given+'·'+second+'·'+suffix;
  }
  return given+'·'+(key==='west'?suffix.split('·').at(-1):suffix);
}
const jobTable=text=>text.split('/').map(entry=>{const [name,weight]=entry.split('*');return [Number(weight??1),name];});
// Weights follow the rough share of each kind of work in its period; farming dominates until late in the twentieth century.
const MODERN_JOBS=[
  [2012,jobTable('农民*22/工厂工人*9/建筑工*6/小摊贩*5/店员*5/服务员*4/办公室职员*5/销售员*4/司机*3/外卖员*3/快递员*3/网约车司机*1.5/保安*2/清洁工*3/家政工*2/保姆*1/仓库工人*2/收银员*2/厨师*3/教师*3/护士*2/客服*2/维修工*2/电工*1/水管工*1/理发师*1/美甲师*.5/裁缝*1/渔民*1.5/矿工*1/会计*1.5/程序员*1.5/工程师*1.5/设计师*1/医生*1/警察*1/士兵*1/健身教练*.5/主播*.4/健身房前台*.3/搬家工人*.5/装修工*1.5/保险推销员*.6/药剂师*.4/牧民*1')],
  [1980,jobTable('农民*32/工厂工人*11/建筑工*5/小摊贩*5/店员*4/售货员*2/司机*3/出租车司机*1/办公室职员*5/纺织工*3/矿工*1.5/教师*3/护士*1.5/厨师*2/服务员*2/装卸工*2/维修工*2/电工*1/渔民*2/裁缝*1.5/理发师*1/会计*1/打字员*.6/邮递员*1/铁路工人*1/士兵*1.5/警察*.8/医生*.8/工程师*1/保安*1/清洁工*2/家政工*2/推销员*1/程序员*.3/牧民*1.2/伐木工*.5/焊工*.8')],
  [1950,jobTable('农民*45/工厂工人*9/建筑工*4/小贩*5/店员*3/纺织工*3/矿工*2/装卸工*2/司机*2/拖拉机手*1/教师*2.5/护士*1/职员*3/打字员*.8/电话接线员*.5/渔民*2/裁缝*2/铁匠*.6/木匠*1.5/士兵*2/佣人*2/洗衣工*1/理发师*.8/铁路工人*1/邮递员*.7/厨师*1.5/医生*.5/会计*.7/牧民*1.5/伐木工*.6/鞋匠*.6')],
  [1920,jobTable('农民*55/佃农*6/工厂工人*6/纺织工*3/矿工*3/码头工*2/小贩*4/店员*2/佣人*3/洗衣工*2/裁缝*2/木匠*2/铁匠*1/车夫*2/人力车夫*1/士兵*3/渔民*2/铁路工人*1/教师*1.5/职员*1.5/厨师*1/理发师*.6/邮差*.5/护士*.5/打字员*.3/牧民*2/鞋匠*.8')],
];
const SETTLED_JOBS=jobTable('雇工*1.5/佣人*1/士兵*.8/挑夫*.6/樵夫*.6/放羊人*.6/船夫*.5/石匠*.4/砖瓦匠*.4/铁匠*.4/洗衣工*.4/屠夫*.3/烧炭工*.3/皮匠*.3/车夫*.3/守夜人*.2/接骨人*.1');
const EARLY_MODERN_JOBS=jobTable('矿工*.4/水手*.4/磨坊工*.3/印刷工*.1');
const PROFILE_JOBS=Object.fromEntries(Object.entries(PROFILES).map(([key,profile])=>[key,tokens(profile[4]).map(role=>[AGRARIAN_WORK.test(role)?5:1,role])]));
function professionFor(key,year,age,rng){
  if(age<72)return '幼儿';
  if(age<168)return year>=1900&&rng()<.8?'学生':'孩童';
  if(age<216&&year>=1950&&rng()<.73)return '学生';
  const modern=MODERN_JOBS.find(([since])=>year>=since);
  if(modern)return weighted(modern[1],rng);
  const own=PROFILE_JOBS[key];
  if(key==='early'||year<-3000)return weighted(own,rng);
  const scale=own.reduce((sum,[weight])=>sum+weight,0)/16;
  const extra=(year>=1500?SETTLED_JOBS.concat(EARLY_MODERN_JOBS):SETTLED_JOBS).map(([weight,role])=>[weight*scale,role]);
  return weighted(own.concat(extra),rng);
}
// The ordinal is the position in the cumulative birth distribution, including the birth month.
// Cumulative birth ordinals at equally spaced calendar checkpoints.
const BIRTH_ANCHORS=[
  [1035,2229,3609,5202,7042,9167,11620,14453,17725,21503,25866,30904,36722,43441,51199,60159,70505,82452,96249,112182,130580,151826,176360,204692,237410,275191,318820,369202,427383,494569,572154,661747,765209,884684,1022651,1181974,1365957,1578417,1823762,2107082,2434256,2812069,3248361,3752184,4333989,5005847,5781696,6677633,7712245,8906996,10286674,11879900,13719729,15844331,18297782,21130984,24402714,28180849,32543772,37581996,43400046,50118626,57877121,66836491,77182611,89130123,102926895,118859159,137257450,158503465,183037981,211369997,244087299,281868651,325497874,375880116,434060621,501246420,578831370,668425073,771886267,891361390,1029329110,1188651747,1372634658,1585094809,1830439964,2113760130,2440933152,2818746665,3255038902,3758861318,4340666368,5012524358,5788373861,6684310890],
  [6690500408,6696749285,6703058092,6709427403,6715857797,6722349862,6728904188,6735521373,6742202019,6748946736,6755756136,6762630842,6769571478,6776578678,6783653080,6790795328,6798006073,6805285972,6812635688,6820055891,6827547256,6835110466,6842746211,6850455185,6858238092,6866095639,6874028544,6882037528,6890123321,6898286660,6906528289,6914848959,6923249427,6931730458,6940292826,6948937311,6957664699,6966475787,6975371376,6984352278,6993419310,7002573298,7011815076,7021145487,7030565380,7040075614,7049677054,7059370576,7069157063,7079037406,7089012505,7099083270,7109250616,7119515472,7129878772,7140341460,7150904489,7161568822,7172335429,7183205293,7194179403,7205258759,7216444371,7227737256,7239138445,7250648976,7262269898,7274002268,7285847157,7297805642,7309878814,7322067773,7334373629,7346797502,7359340525,7372003841,7384788603,7397695976,7410727135,7423883269,7437165575,7450575263,7464113556,7477781686,7491580899,7505512451,7519577613,7533777665,7548113901,7562587627,7577200162,7591952837,7606846996,7621883996,7637065206,7652392010],
  [7681312245,7711492591,7742987955,7775855634,7810155423,7845949721,7883303648,7922285160,7962965173,8005417694,8049719956,8095952555,8144199600,8194548864,8247091946,8301924433,8359146080,8418860987,8481177791,8546209861,8614075507,8684898194,8758806765,8835935679,8916425252,9000421915,9088078479,9179554413,9275016134,9374637311,9478599180,9587090873,9700309764,9818461825,9941762006,10070434619,10204713753,10344843694,10491079374,10643686832,10802943698,10969139701,11142577193,11323571699,11512452494,11709563199,11915262407,12129924336,12353939510,12587715468,12831677508,13086269455,13351954478,13629215922,13918558196,14220507685,14535613711,14864449529,15207613374,15565729547,15939449550,16329453272,16736450228,17161180847,17604417818,18066967501,18549671389,19053407640,19579092675,20127682847,20700176178,21297614176,21921083729,22571719084,23250703908,23959273443,24698716755,25470379075,26275664247,27116037288,27993027044,28908228979,29863308072,30860001850,31900123547,32985565404,34118302109,35300394393,36533992776,37821341481,39164782514,40566759931,42029824277,43556637230,45149976443,46812740597],
  [47004262997,47196596021,47389743100,47583707678,47778493217,47974103192,48170541090,48367810417,48565914692,48764857449,48964642236,49165272617,49366752173,49569084495,49772273195,49976321896,50181234239,50387013879,50593664487,50801189749,51009593367,51218879059,51429050558,51640111614,51852065992,52064917472,52278669852,52493326944,52708892578,52925370600,53142764871,53361079268,53580317688,53800484039,54021582251,54243616267,54466590048,54690507571,54915372831,55141189840,55367962625,55595695232,55824391723,56054056178,56284692694,56516305386,56748898384,56982475839,57217041916,57452600801,57689156695,57926713818,58165276408,58404848720,58645435029,58887039626,59129666821,59373320941,59618006335,59863727366,60110488418,60358293892,60607148210,60857055810,61108021151,61360048710,61613142982,61867308482,62122549745,62378871323,62636277789,62894773735,63154363772,63415052530,63676844661,63939744834,64203757739,64468888086,64735140604,65002520043,65271031172,65540678783,65811467683,66083402706,66356488700,66630730538,66906133113,67182701336,67460440141,67739354483,68019449338,68300729702,68583200592,68866867049,69151734130,69437806920],
  [69544811015,69651932089,69759170271,69868443816,69975918694,70083511066,70191221060,70300975373,70408923105,70516988848,70625172731,70735409926,70843832593,70952373790,71061033646,71171755849,71280655540,71389674282,71498812207,71610021551,71719400365,71828898754,71938516850,72050215478,72160075523,72270055669,72380156048,72492346114,72602689507,72713153529,72823738314,72936421980,73047250847,73158200875,73269272197,73382451633,73493768111,73605206283,73716766282,73830443671,73942249905,74054178368,74166229194,74280406726,74392704871,74505125783,74617669596,74732349472,74845141691,74958057218,75071096187,75186280617,75299569085,75412981403,75526517707,75642208910,75755995810,75869907105,75983942931,76100143138,76214430663,76328843131,76443380677,76560092126,76674882479,76789798324,76904839797,77022064739,77137360132,77252781568,77368329187,77486069879,77601872534,77717801787,77833857777,77952116490,78068428639,78184867942,78301434541,78420213553,78537037437,78653989035,78771068488,78890370090,79007707960,79125174107,79242768671,79362595160,79480449279,79598432239,79716544180,79836897867,79955270505,80073772551,80192404146,80313287349],
  [80334549028,80357694050,80379162136,80402531849,80424208346,80447804931,80469691862,80493517522,80515616930,80539673888,80561987836,80586278337,80608808907,80633335219,80656084516,80680848928,80703819073,80728823897,80752017034,80777264604,80800682899,80826175570,80849821209,80875561362,80899436552,80925426588,80949533557,80975775903,81000116901,81026614007,81051191306,81077945644,81102761538,81129775606,81154832411,81182108730,81207408785,81234949901,81260495568,81288304051,81314097714,81342176161,81368220227,81396571258,81422868158,81451494419,81478046609,81506950772,81533760728,81562945491,81590015717,81619483805,81646816827,81676570989,81704169359,81734212372,81762078666,81792413335,81820550153,81851179309,81879589278,81910515781,81939201552,81970428287,81999392538,82030922421,82060167855,82092003829,82121533176,82153678211,82183494227,82215951325,82246056794,82278828983,82309226714,82342317053,82373009884,82406421463,82437412257,82471148194,82502439846,82536503289,82568098718,82602492848,82634395004,82669123029,82701334890,82736400053,82768924624,82804330198,82837170516,82872919806,82906078936,82942175277,82975656314,83012103077],
  [83039214450,83068727560,83096102558,83125902646,83153543831,83183633687,83211543648,83241926091,83270107441,83300785315,83329240694,83360216872,83388948944,83420226326,83449237781,83480819297,83510112852,83542001459,83571579857,83603778541,83633644552,83666156327,83696312748,83729140659,83759590314,83792737436,83823483175,83856952611,83887997314,83921792198,83953138772,83987262269,84018913649,84053368955,84085328105,84120118446,84152388358,84187516991,84220100688,84255570903,84288471436,84324286555,84357507004,84393670380,84427213856,84463728876,84497598521,84534468603,84568667587,84605896185,84640427712,84678018311,84712885614,84750841734,84786048078,84824373275,84859921956,84898619817,84934514165,84973588314,85009831689,85049285786,85085881583,85125719321,85162670966,85202896076,85240207030,85280823279,85318497035,85359508226,85397548312,85438958286,85477368264,85519180898,85557964366,85600183575,85639344163,85681973901,85721515277,85764559536,85804485402,85847948213,85888262308,85932147740,85972853839,86017166002,86058267918,86103010961,86144512541,86189690654,86231595785,86277213199,86319525804,86365586791,86408310833,86454819705],
  [86476351081,86497940526,86519588198,86544917614,86566691981,86588525072,86610417046,86636032316,86658052415,86680131901,86702270935,86728175284,86750443889,86772772551,86795161433,86821358123,86843878039,86866458689,86889100239,86915592569,86938366631,86961202114,86984099183,87010890490,87033921566,87057014757,87080170228,87107263886,87130554878,87153908685,87177325475,87204724896,87228278736,87251896100,87275577159,87303285794,87327105449,87350989344,87374937654,87402958992,87427047461,87451200896,87475419472,87503757042,87528117360,87552543376,87577035269,87605692640,87630327874,87655029548,87679797842,87708778624,87733691876,87758672319,87783720133,87813027974,87838222383,87863484741,87888815229,87918453822,87943932560,87969480013,87995096367,88025069444,88050835720,88076671487,88102576931,88132888266,88158945325,88185072659,88211270458,88241923869,88268274992,88294697184,88321190635,88352189983,88378838490,88405558867,88432351307,88463700495,88490649741,88517671669,88544766473,88576469449,88603722829,88631049710,88658450290,88690511047,88718071993,88745707269,88773417076,88805839652,88833711634,88861658785,88889681309,88922469787],
  [88945834271,88969295094,88992852654,89020459271,89044227798,89068094331,89092059273,89120143293,89144322850,89168602108,89192981477,89221551155,89246148851,89270847972,89295648935,89324712670,89349735736,89374861979,89400091827,89429658163,89455113954,89480674707,89506340856,89536418484,89562314483,89588317260,89614427255,89645025017,89671368837,89697821282,89724382798,89755509690,89782309075,89809218963,89836239809,89867904980,89895167808,89922543050,89950031169,89982243927,90009978213,90037826857,90065790330,90098560145,90126774042,90155104274,90183551321,90216887826,90245589627,90274409775,90303348758,90337261754,90366459897,90395778433,90425217860,90459717315,90489420383,90519245927,90549194451,90584290507,90614507232,90644848550,90675314976,90711017950,90741757214,90772623227,90803616511,90839936898,90871207738,90902607519,90934136771,90971085249,91002896857,91034839636,91066914125,91104501555,91136863284,91169358450,91201987606,91240225037,91273146399,91306203506,91339396919,91378295593,91411786266,91445415032,91479182460,91518753811,91552823640,91587033950,91621385320,91661640980,91696299981,91731101892,91766047303,91806999106],
  [91838954538,91871198995,91903735093,91942065993,91975243057,92008720196,92042500124,92082296386,92116741784,92151498729,92186570038,92227887682,92263649902,92299735578,92336147637,92379044823,92416174206,92453639411,92491443476,92535980589,92574529400,92613426872,92652676157,92698915891,92738938394,92779322887,92820072644,92868080088,92909632621,92951560983,92993868572,93043711304,93086852360,93130383612,93174308588,93226056771,93270847077,93316042495,93361646690,93415373167,93461875773,93508798979,93556146588,93611926988,93660207353,93708924398,93758082071,93815994913,93866121001,93916700462,93967737395,94027864202,94079906573,94132419648,94185407686,94247833095,94301865007,94356385618,94411399348,94476211234,94532308745,94588913638,94646030502,94713320098,94771562174,94830331030,94889631428,94959493455,95019962083,95080977627,95142545036,95215077836,95277858133,95341206256,95405127341,95480433015,95545613356,95611383230,95677747970,95755932523,95823604660,95891888867,95960790681,96041964171,96112223363,96183118024,96254653903,96338930595,96411875743,96485480654,96559751295,96647249822,96722983608,96799402379,96876512331,96967355861],
  [96976427944,96985509679,96994601079,97012812909,97021933360,97031063516,97040203387,97058512316,97067681394,97076860229,97086048830,97104455374,97113673338,97122901111,97132138702,97150643383,97159910494,97169187465,97178474307,97197077648,97206394167,97215720600,97225056956,97243759482,97253125674,97262501831,97271887965,97290690206,97300106334,97309532481,97318968659,97337871146,97347337477,97356813881,97366300368,97385303636,97394820438,97404347366,97413884431,97432989017,97442556559,97452134281,97461722195,97480928638,97490547191,97500175977,97509815010,97529123855,97538793689,97548473813,97558164237,97577576029,97587297420,97597029154,97606771243,97626286532,97636059753,97645843373,97655637403,97675256739,97685082067,97694917850,97704764098,97724488037,97734365750,97744253973,97754152718,97773981817,97783912193,97793853137,97803804658,97823739478,97833722799,97843716744,97853721322,97873762427,97883798976,97893846204,97903904123,97924052079,97934142139,97944242935,97954354479,97974609856,97984753712,97994908362,98005073816,98025437187,98035635126,98045843916,98056063569,98076535509,98086787820,98097051039,98107325179,98127906268],
  [98137258070,98155987207,98165364559,98184144866,98193547837,98212379453,98221808113,98240691179,98250145599,98269080254,98278560505,98297546890,98307053042,98326091300,98335623422,98354713694,98364271859,98383414287,98392998565,98412193291,98421803755,98441050922,98450687642,98469987394,98479650442,98499002922,98508692371,98528097723,98537813644,98557272013,98567014478,98586526009,98596295091,98615859928,98625655700,98645273990,98655096525,98674768414,98684617784,98704343418,98714219697,98733999223,98743902485,98763736049,98773666368,98793554119,98803511568,98823453653,98833438307,98853434876,98863446808,98883498009,98893537294,98913643276,98923709990,98943870903,98953965119,98974181113,98984302907,99004574133,99014723581,99035050188,99045227365,99065609507,99075814488,99096252315,99106485178,99126978842,99137239661,99157789316,99168078168,99188683966,99199000928,99219663022,99230008171,99250726715,99261100128,99281875277,99292277030,99313108938,99323539110,99344427932,99354886599,99375832491,99386319733,99407322850,99417838743,99438899243,99449443866,99470561904,99481135336,99502311070,99512913390,99534146977,99544778263,99566069862],
  [99575143630,99584224224,99593311650,99602405912,99611507016,99620614966,99629729768,99638851427,99647979949,99657115337,99666257598,99675406737,99684562759,99693725669,99702895472,99712072173,99721255778,99730446292,99739643720,99748848067,99758059338,99767277539,99776502675,99785734751,99794973772,99804219743,99813472671,99822732559,99831999413,99841273239,99850554041,99859841826,99869136597,99878438361,99887747122,99897062887,99906385660,99915715446,99925052251,99934396080,99943746938,99953104831,99962469764,99971841742,99981220770,99990606855,100000000000]
];
const BIRTH_PERIODS=EPOCHS.map(([,epoch],i)=>{
  const end=epoch[1]===2027?2026*12+11:epoch[1]*12;
  const duration=end-epoch[0]*12;
  return {begin:epoch[0]*12,duration,last:BIRTH_ANCHORS[i].at(-1),epoch};
});
function monthOfBirth(id,epochIndex){
  const {begin,duration}=BIRTH_PERIODS[epochIndex];
  const edges=BIRTH_ANCHORS[epochIndex];
  let lo=0,hi=edges.length-1;
  while(lo<hi){
    const middle=(lo+hi)>>1;
    if(edges[middle]<id)lo=middle+1;
    else hi=middle;
  }
  const prior=lo?edges[lo-1]:(BIRTH_PERIODS[epochIndex-1]?.last??0);
  const firstMonth=Math.floor(duration*lo/edges.length);
  const span=Math.floor(duration*(lo+1)/edges.length)-firstMonth;
  return begin+firstMonth+Math.floor((id-prior-1)*span/(edges[lo]-prior));
}
// A post, not a description: "乾隆皇帝" is shown as 皇帝, "德国外交部长" as 外交部长, "唐朝将领" as 将领.
const TITLE_PREFIX=/^(美国|英国|法国|德国|苏联|苏俄|日本|印度|俄罗斯帝国|俄罗斯|俄国|奥斯曼|奥地利|意大利|伊拉克|土耳其|智利|加纳|肯尼亚|坦桑尼亚|新加坡|刚果|古巴|埃及|南非|沙特阿拉伯|巴基斯坦|朝鲜|越南|伊朗|莫卧儿|清朝|明朝|唐朝|唐代|北宋|南宋|西汉|东汉末年|东汉|蜀汉|曹魏|孙吴|东吴|武周|秦朝|秦国|齐国|战国赵国|战国|春秋|雅典|马其顿|罗马|东罗马|西罗马|迦太基|阿拉伯|倭马亚王朝|阿拔斯王朝|阿拔斯|塞尔柱|法蒂玛王朝|阿尤布王朝|蒙古帝国|蒙古|帖木儿帝国|萨法维王朝|卡扎尔王朝|孔雀王朝|托勒密王朝|阿卡德王国|古巴比伦|新巴比伦|古埃及|波斯|斯巴达|本都|伊庇鲁斯|英格兰与丹麦|英格兰|苏格兰|大不列颠|威塞克斯|丹麦|瑞典|普鲁士|哈布斯堡|神圣罗马帝国|神圣罗马|西班牙|卡斯蒂利亚|夏威夷|祖鲁|阿散蒂|马里帝国|印加|阿兹特克|蒲甘王朝|吴哥|东吁王朝|阮朝|越南陈朝|陈朝|南唐|后金|高句丽|吐蕃|匈人|德意志帝国|德川家|明郑|江户幕府|日本战国|战国|明治时期|美利坚联盟国|大哥伦比亚|南美独立战争|墨西哥革命|印度起义|古巴独立战争|海地革命|胡斯派|瓦拉几亚|波兰立陶宛|波兰|扎波罗热哥萨克|恩东戈与马坦巴|拉科塔部落|拉科塔战争|阿帕奇|迈索尔|马拉塔|伊斯兰教|基督教|天主教|唐代佛教|东晋佛教|陆军|海军|亚历山大麾下|切鲁西部族|国家或|苏联对外贸易|开国|早期|伊朗|英国陆军|法兰克|法兰克军队|蜀汉|奥斯曼海军|明朝水师|朝鲜水军|雅典海军)/;
function plainTitle(title){
  let t=String(title||'').split('、')[0];
  if(/皇帝$|^汉高祖$|^汉武帝$|^汉光武帝$|^隋文帝$|^唐太宗$|^唐玄宗$|^宋太祖$|^元世祖$|^明太祖$|^明成祖$/.test(t))return '皇帝';
  for(const [re,post] of [[/天皇$/,'天皇'],[/沙皇$/,'沙皇'],[/法老$/,'法老'],[/女王$/,'女王'],[/王后$/,'王后'],[/国王$/,'国王'],[/赞普$/,'赞普'],[/大汗$/,'大汗'],[/苏丹$/,'苏丹'],[/沙阿$/,'沙阿'],[/哈里发$/,'哈里发'],[/大公$/,'大公'],[/君主$/,'君主'],
    [/(创始人|创立者|开祖)$/,/王朝/.test(t)?'君主':'宗教领袖'],[/统治者$/,'君主'],[/核心人物$|宗教领袖$|圣徒运动领袖$/,'宗教领袖'],[/主席$/,'主席'],[/僧人$/,'僧人'],[/将领$/,'将领'],[/统帅$/,'统帅'],[/元帅$/,'元帅'],[/委员长$/,'委员长'],[/总督$/,'总督']])if(re.test(t))return post;
  for(let n=0;n<4;n++){const m=t.match(TITLE_PREFIX);if(!m||m[0].length>=t.length||t[m[0].length]==='教')break;t=t.slice(m[0].length);}
  return t;
}
function historicalIdentity(row){
  const [id,name,categoryIndex,title,birthMonth,birthDetail,birthDay,deathMonth,deathDetail,place,region,country,female,,qid,talents,originalName,looksEstimate,happyEstimate,deathDay]=row;
  const birth=Math.floor(birthMonth/12),month=birthMonth-birth*12;
  let profile=nationalProfile(culturalProfile(region,birth,randomFor(id,0x19ccfe83)),region,birth,randomFor(id,0x6e47a1c3)).key;
  if(['CN','TW','HK','MO'].includes(country))profile=birth<500?'chinaEarly':birth<1949?'chinaImperial':'chinaModern';
  if(country==='JP')profile='japan';
  if(['KR','KP'].includes(country))profile='korea';
  if(country==='MN')profile='chinaImperial';
  if(region==='欧洲')profile=birth<600?'mediterranean':'europe';
  if(country==='EG'&&birth<650)profile=birth<-330?'egypt':'nileLate';
  if(country==='US'||country==='CA'||country==='AU'||country==='NZ')profile='north';
  const life=deathMonth===null?null:Math.max(1,deathMonth-birthMonth-(deathDay!==undefined&&deathDay<birthDay?1:0));
  const maxAge=life===null?Math.max(0,Math.min(PRESENT_MONTH-birthMonth,59*12)):life-1;
  const historical={
    category:HISTORICAL_CATEGORIES[categoryIndex],categoryIndex,title:plainTitle(title),originalName,qid,country,birthDetail,birthDay,deathDetail,looksEstimate,happyEstimate,
    occupation:HISTORICAL_OCCUPATIONS.get(id),
  };
  historical.tags=curatedTalents(HISTORICAL_EDITORIAL_TALENTS[id])
    .sort((a,b)=>a.rank-b.rank);
  // The original estimates still feed the six-attribute model for legacy cards.
  historical.attributeTags=historicalProfile(id)?null:
    (id===CHIANG_ID?talents.map(([i,rank,tier])=>({i,rank,tier})):
      famousTalents(id,birth,categoryIndex,FAMOUS_CRAFT[name]??historical.occupation,talents.map(([i,rank,tier])=>({i,rank,tier}))))
      .sort((a,b)=>a.rank-b.rank);
  return {id,name,birth,month,birthMonth,maxAge,life,region,place,female:!!female,profile,historical};
}
// Extra talents for famous people, drawn from what their field calls for; the most famous get more, and some rank among history's top ten.
const FAMOUS_TALENT_POOLS={
  科学家:'逻辑推理/抽象思维/数量直觉/实验设计/好奇心/专注力/心算/工作记忆/测量/几何/图案辨识/空间推理/类比能力/毅力/细心/长期记忆',
  哲学家:'抽象思维/逻辑推理/类比能力/语言习得/写作/口才/好奇心/专注力/词汇量/想象力/长期记忆/冷静',
  国家或政府首脑:'领导力/谋略/说服力/口才/预判/冷静/抗压力/协商/感染力/面孔记忆/名字记忆/胆量/自律/适应力',
  将领:'谋略/领导力/预判/胆量/冷静/方向感/抗压力/耐力/驾驭/弓术/估距/好胜心/适应力/记路',
  大臣:'谋略/协商/条理性/说服力/文献整理/写作/口才/纠纷调解/会计/细心/耐心',
  宗教人物:'感染力/同理心/口才/毅力/讲故事/耐心/语言习得/自律/冷静/乐观',
};
// The first names are the person's signature talents.
const FAMOUS_OCCUPATION_POOLS=[
  [/^SOCCER/,'足球/身体协调/爆发力/反应速度/耐力/预判/好胜心/平衡感/运动模仿/弹跳力'],
  [/AMERICAN FOOTBALL/,'爆发力/身体协调/投掷准度/反应速度/耐力/好胜心/胆量'],
  [/BASKETBALL/,'篮球/弹跳力/身体协调/爆发力/反应速度/投掷准度/好胜心/耐力'],
  [/TABLE TENNIS/,'乒乓球/反应速度/手眼协调/预判/专注力/手稳/好胜心'],
  [/BOXER/,'拳击/爆发力/反应速度/耐力/耐痛/胆量/好胜心/身体协调'],
  [/MARTIAL/,'武术/身体协调/爆发力/反应速度/平衡感/自律/运动模仿/耐力'],
  [/SWIMMER/,'游泳/水性/耐力/爆发力/身体协调/自律'],
  [/CRICKETER/,'手眼协调/投掷准度/反应速度/身体协调/耐力/好胜心'],
  [/RACING/,'驾驶/反应速度/胆量/冷静/手眼协调/好胜心/预判'],
  [/ATHLETE/,'耐力/爆发力/身体协调/反应速度/好胜心/平衡感/自律'],
  [/CHESS/,'谋略/预判/工作记忆/专注力/逻辑推理/冷静/图案辨识'],
  [/COMPOSER/,'作曲/和声感/音高辨识/节奏感/乐器演奏/音色辨别/专注力/想象力'],
  [/MUSICIAN/,'乐器演奏/音高辨识/节奏感/和声感/音色辨别/手指灵活/感染力'],
  [/SINGER/,'歌唱/感染力/音高辨识/节奏感/音色辨别/舞蹈'],
  [/DANCER/,'舞蹈/节奏感/身体协调/平衡感/运动模仿/感染力'],
  [/PAINTER/,'绘画/色彩辨别/审美力/形状记忆/想象力/色彩记忆/手稳/空间推理'],
  [/CALLIGRAPHER/,'书法/审美力/手稳/形状记忆/专注力/写作'],
  [/COMIC ARTIST/,'绘画/讲故事/想象力/幽默感/形状记忆/审美力'],
  [/^ARTIST/,'绘画/审美力/想象力/创意联想/色彩辨别/雕刻'],
  [/SCULPTOR/,'雕刻/空间推理/手稳/审美力/形状记忆/毅力'],
  [/ARCHITECT/,'营造/空间推理/审美力/测量/几何/装饰设计/想象力'],
  [/FASHION DESIGNER/,'审美力/装饰设计/缝纫/色彩辨别/色彩记忆/想象力'],
  [/^DESIGNER/,'审美力/工业设计/装饰设计/平面设计/空间推理/想象力'],
  [/JOURNALIST/,'新闻采访/写作/口才/好奇心/词汇量/胆量'],
  [/WRITER/,'写作/讲故事/词汇量/想象力/语法感/诗歌/情绪感知/长期记忆'],
  [/FILM DIRECTOR|PRODUCER/,'导演/讲故事/审美力/想象力/领导力/电影摄影/剪辑/情绪感知'],
  [/COMEDIAN/,'幽默感/电影表演/口音模仿/感染力/运动模仿/情绪感知'],
  [/ACTOR/,'电影表演/感染力/口音模仿/情绪感知/运动模仿/幽默感'],
  [/MATHEMATICIAN/,'数量直觉/逻辑推理/抽象思维/心算/几何/图案辨识/工作记忆/专注力'],
  [/PHYSICIST/,'抽象思维/数量直觉/逻辑推理/实验设计/好奇心/心算/专注力'],
  [/ASTRONOMER/,'天文观测/数量直觉/几何/历法/测量/细心/好奇心'],
  [/CHEMIST/,'实验设计/细心/逻辑推理/好奇心/测量/嗅觉辨别'],
  [/BIOLOGIST/,'植物辨识/好奇心/细心/实验设计/图案辨识/耐心'],
  [/GEOLOGIST/,'测量/图案辨识/好奇心/细心/攀登/耐力'],
  [/COMPUTER/,'编程/逻辑推理/抽象思维/数据分析/数量直觉/软件架构'],
  [/INVENTOR/,'创意联想/机械维修/实验设计/空间推理/毅力/好奇心/电路维修'],
  [/ENGINEER/,'空间推理/测量/机械维修/数量直觉/营造/电路维修'],
  [/PSYCHOLOGIST/,'情绪感知/同理心/抽象思维/写作/逻辑推理/好奇心'],
  [/PHYSICIAN/,'护理/细心/同理心/草药辨识/逻辑推理/冷静'],
  [/LINGUIST/,'语言习得/语法感/词汇量/口音模仿/翻译/长期记忆'],
  [/HISTORIAN/,'文献整理/写作/长期记忆/语言习得/条理性/细心'],
  [/GEOGRAPHER/,'制图/方向感/测量/空间推理/好奇心/耐力'],
  [/ARCHAEOLOGIST|ANTHROPOLOGIST/,'好奇心/文献整理/细心/耐心/语言习得/图案辨识'],
  [/SOCIOLOGIST|POLITICAL SCIENTIST/,'抽象思维/写作/逻辑推理/数据分析/同理心/好奇心'],
  [/ECONOMIST/,'数量直觉/逻辑推理/抽象思维/数据分析/写作/预判'],
  [/BUSINESS/,'交易/谋略/预判/说服力/领导力/协商/会计'],
  [/LAWYER|JUDGE/,'口才/逻辑推理/说服力/纠纷调解/冷静/写作/长期记忆'],
  [/SOCIAL ACTIVIST/,'感染力/口才/说服力/毅力/同理心/领导力/胆量'],
  [/EXPLORER/,'方向感/胆量/航海/导航/耐力/适应力'],
  [/PILOT/,'飞行/飞行导航/冷静/反应速度/方向感/胆量'],
  [/ASTRONAUT/,'飞行/冷静/抗压力/耐力/反应速度/胆量'],
  [/PIRATE/,'航海/帆船操控/胆量/谋略/导航/领导力'],
  [/NOBLEMAN/,'驾驭/领导力/谋略/口才/审美力/弓术'],
  [/PUBLIC WORKER/,'条理性/协商/细心/耐心/文献整理/合作性'],
  [/POLITICIAN|DIPLOMAT/,'口才/说服力/协商/谋略/领导力/冷静/感染力'],
];
// What a few people are best known for, where the occupation on record points elsewhere.
const FAMOUS_CRAFT={'李小龙':'MARTIAL ARTS','迈克尔·杰克逊':'SINGER','弗雷迪·默丘里':'SINGER','鲍勃·马利':'SINGER','列奥纳多·达·芬奇':'PAINTER','玛丽·居里':'CHEMIST','王羲之':'CALLIGRAPHER','王献之':'CALLIGRAPHER','颜真卿':'CALLIGRAPHER','柳公权':'CALLIGRAPHER','欧阳询':'CALLIGRAPHER','怀素':'CALLIGRAPHER','米芾':'CALLIGRAPHER','赵孟頫':'CALLIGRAPHER','沃尔特·迪士尼':'COMIC ARTIST'};
const FAMOUS_CRAFT_NAMES=new Set(Object.values(FAMOUS_CRAFT));
// Occupations that are a role rather than a craft: their pool follows the person's category (ruler, general, minister...).
const FAMOUS_ROLE_OCCUPATIONS=/^(POLITICIAN|MILITARY PERSONNEL|NOBLEMAN|RELIGIOUS FIGURE|PHILOSOPHER|DIPLOMAT)$/;
const FAMOUS_FALLBACK='毅力/专注力/好奇心/冷静/适应力/想象力/口才/自律/长期记忆/细心';
const MIND_TALENTS=new Set('逻辑推理/抽象思维/数量直觉/心算/工作记忆/长期记忆/类比能力/谋略/预判/口才/说服力/语言习得/词汇量/语法感/空间推理/图案辨识/实验设计/几何/算术/专注力/规律学习/想象力/创意联想/写作/作曲/编程/领导力/协商/情景记忆/好奇心'.split('/').map(n=>ABILITY_INDEX_BY_NAME.get(n)).filter(i=>i!==undefined));
const BODY_TALENTS=new Set('耐力/爆发力/身体协调/反应速度/平衡感/握力/弹跳力/投掷准度/水性/耐痛/愈合力/耐寒/足球/篮球/乒乓球/拳击/武术/摔跤/游泳/舞蹈/攀登/运动模仿'.split('/').map(n=>ABILITY_INDEX_BY_NAME.get(n)).filter(i=>i!==undefined));
const famousOrder=id=>HISTORICAL_FAME_INDEX.get(id)??HISTORICAL_ROWS.length;
function famousPool(categoryIndex,occupation){
  // Rulers, generals, ministers, philosophers and religious figures are defined by their role; everyone else by their occupation.
  const occ=occupation||'',byRole=categoryIndex>=1&&categoryIndex<=5&&!FAMOUS_CRAFT_NAMES.has(occ)?FAMOUS_TALENT_POOLS[HISTORICAL_CATEGORIES[categoryIndex]]:null;
  return ((byRole??FAMOUS_OCCUPATION_POOLS.find(([re])=>re.test(occ))?.[1]??FAMOUS_TALENT_POOLS[HISTORICAL_CATEGORIES[categoryIndex]]??'')+'/'+FAMOUS_FALLBACK)
    .split('/').map(name=>ABILITY_INDEX_BY_NAME.get(name)).filter(i=>i!==undefined);
}
// Signature talent rank: the most famous are among history's best at it.
// Fame is not ability. Each famous person's card rarity follows what they could actually do:
// the all-time greats of their field are UR; most accomplished figures SSR; those famous mainly for a post, a birth or notoriety SR or R.
const FAMOUS_MERIT_BY_NAME={"Pope John Paul II":3,"Pope Gregory I":3,"Pope Benedict XVI":3,"Pope Innocent III":3,"Pope Leo I":3,"Pope Sylvester II":3,"Lee Kuan Yew":3,"Otto von Bismarck":3,"Alfred the Great":3,"Chandragupta Maurya":3,"Abbas the Great":3,"Nader Shah":3,"Ivan III of Russia":3,"Yongle Emperor":3,"Emperor Wen of Sui":3,"Emperor Guangwu of Han":3,"Songtsen Gampo":3,"Pachacuti":3,"Shaka":3,"Sundiata Keita":3,"Jayavarman VII":3,"Bayinnaung":3,"Kamehameha I":3,"Nurhaci":3,"Sargon of Akkad":3,"Gustav I of Sweden":3,"Menelik II":3,"Toussaint Louverture":3,"José de San Martín":3,"Alexander Hamilton":3,"Jawaharlal Nehru":3,"Julius Nyerere":3,"Kwame Nkrumah":3,"Václav Havel":3,"Helmut Kohl":3,"Willy Brandt":3,"Charles X Gustav of Sweden":3,"Aurangzeb":3,"Shah Jahan":3,"Emperor Xuanzong of Tang":3,"Tipu Sultan":3,"Babur":3,"Anawrahta":3,"Osei Tutu I":3,"Emperor Gia Long":3,"Queen Nzinga":3,"Ismail I":3,"Simón Bolívar":3,"Mustafa Kemal Atatürk":3,"Charles de Gaulle":3,"Franklin D. Roosevelt":3,"Thomas Jefferson":3,"Elizabeth I of England":3,"Catherine the Great":3,"Kublai Khan":3,"Hongwu Emperor":3,"Kangxi Emperor":3,"Emperor Wu of Han":3,"Emperor Gaozu of Han":3,"Wu Zetian":3,"Ögedei Khan":3,"Möngke Khan":3,"Harun al-Rashid":3,"Justinian I":3,"Basil II":3,"Trajan":3,"Hadrian":3,"Marcus Aurelius":3,"Constantine the Great":3,"Frederick the Great":3,"Maria Theresa":3,"Gustavus Adolphus of Sweden":3,"Louis XIV of France":3,"Henry VIII":3,"Charles V, Holy Roman Emperor":3,"Philip II of Macedon":3,"Darius the Great":3,"Ramesses II":3,"Hammurabi":3,"Cleopatra":3,"Augustus":4,"Deng Xiaoping":3,"Alexander Suvorov":3,"Helmuth von Moltke the Elder":3,"Epaminondas":3,"Arthur Wellesley, 1st Duke of Wellington":3,"Võ Nguyên Giáp":3,"Konstantin Rokossovsky":3,"Saigō Takamori":3,"Louis-Nicolas Davout":3,"Narses":3,"Minamoto no Yoshitsune":3,"Takeda Shingen":3,"Uesugi Kenshin":3,"Zhang Fei":3,"Koxinga":3,"Aleksandr Vasilevsky":3,"Michiel de Ruyter":3,"Henri de La Tour d'Auvergne, Viscount of Turenne":3,"Louis, Grand Condé":3,"Maurice de Saxe":3,"Tōgō Heihachirō":3,"Trần Hưng Đạo":3,"Huo Qubing":3,"Wei Qing":3,"Li Jing (Tang dynasty)":3,"Guo Ziyi":3,"Xu Da":3,"Bai Qi":3,"Li Mu":3,"Han Shizhong":3,"Yu Qian":3,"John Churchill, 1st Duke of Marlborough":3,"Raimondo Montecuccoli":3,"Bertrand du Guesclin":3,"Eulji Mundeok":3,"Amr ibn al-As":3,"Sa'd ibn Abi Waqqas":3,"Tariq ibn Ziyad":3,"Muhammad bin Qasim":3,"Hamilcar Barca":3,"Stilicho":3,"Robert E. Lee":3,"Chester W. Nimitz":3,"Lian Po":3,"Tian Dan":3,"Li Guang":3,"Zhou Yu":3,"Lu Xun (Eastern Wu)":3,"Zhao Yun":3,"Ma Chao":3,"Zhang Liao":3,"Huang Zhong":3,"Meng Tian":3,"Ban Chao":3,"Wu Qi":3,"Sanada Yukimura":3,"Date Masamune":3,"Miyamoto Musashi":3,"Simo Häyhä":3,"Ahmad Shah Massoud":3,"Omar Mukhtar":3,"Abd el-Krim":3,"Crazy Horse":3,"Sitting Bull":3,"Geronimo":3,"Baji Rao I":3,"Jan Karol Chodkiewicz":3,"Pyotr Bagration":3,"Dragut":3,"Joseph Radetzky von Radetz":3,"Gebhard Leberecht von Blücher":3,"André Masséna":3,"Jean Lannes":3,"Michel Ney":3,"Zhang Juzheng":3,"Guan Zhong":3,"Shang Yang":3,"Li Si":3,"Xiao He":3,"Fang Xuanling":3,"Wei Zheng":3,"Di Renjie":3,"Yelü Chucai":3,"Zeng Guofan":3,"Zuo Zongtang":3,"Li Hongzhang":3,"Nizam al-Mulk":3,"Jean-Baptiste Colbert":3,"Klemens von Metternich":3,"Charles Maurice de Talleyrand-Périgord":3,"Sokollu Mehmed Pasha":3,"Köprülü Mehmed Pasha":3,"Pargalı Ibrahim Pasha":3,"Thomas Cromwell":3,"Camillo Benso":3,"Jean Monnet":3,"Ōkubo Toshimichi":3,"Kido Takayoshi":3,"Iwakura Tomomi":3,"Amir Kabir":3,"Pyotr Stolypin":3,"Sergei Witte":3,"Jeong Do-jeon":3,"Yi I":3,"Yao Chong":3,"Raja Todar Mal":3,"William Pitt the Younger":3,"Maximilien de Béthune, Duke of Sully":3,"Anne Robert Jacques Turgot":3,"Jacques Necker":3,"Joseph Fouché":3,"Henry Kissinger":3,"George Marshall":3,"Mutsu Munemitsu":3,"Sima Yi":3,"Cardinal Richelieu":3,"Jules Mazarin":3,"Benjamin Franklin":3,"Scipio Africanus":3,"Belisarius":3,"Khalid ibn al-Walid":3,"Georgy Zhukov":3,"Erich von Manstein":3,"Erwin Rommel":3,"Prince Eugene of Savoy":3,"Mikhail Kutuzov":3,"Khayr al-Din Barbarossa":3,"Yue Fei":3,"Qi Jiguang":3,"Yi Sun-sin":3,"Ulysses S. Grant":3,"Oda Nobunaga":3,"Tokugawa Ieyasu":3,"Toyotomi Hideyoshi":3,"Xiang Yu":3,"Cao Cao":3,"Guan Yu":3,"Zheng He":3,"Lü Bu":3,"Liu Bei":3,"Sun Quan":3,"Cao Pi":3,"Cao Zhi":3,"Queen Victoria":2,"Elizabeth II":2,"George VI":2,"Franz Joseph I of Austria":2,"Louis XVI of France":2,"Charles I of England":2,"James VI and I":2,"George III of the United Kingdom":2,"Charles II of England":2,"Wilhelm II, German Emperor":2,"Anne, Queen of Great Britain":2,"John, King of England":2,"Richard III of England":2,"Nicholas II of Russia":2,"Francis II, Holy Roman Emperor":2,"Napoleon III":2,"Hirohito":2,"Tiberius":2,"Claudius":2,"Bhumibol Adulyadej":2,"Mohammad Reza Pahlavi":2,"Kim Il-sung":2,"Saddam Hussein":2,"Muammar Gaddafi":2,"Nikita Khrushchev":2,"Boris Yeltsin":2,"Silvio Berlusconi":2,"Jimmy Carter":2,"George H. W. Bush":2,"John F. Kennedy":2,"Alain Delon":2,"Brigitte Bardot":2,"Marlene Dietrich":2,"Audrey Hepburn":2,"Marlon Brando":2,"Richard Harris":2,"James Stewart":2,"Richard Burton":2,"Jean-Paul Belmondo":2,"Patrick Swayze":2,"Louis de Funès":2,"Robin Williams":2,"Marilyn Monroe":2,"Claudia Cardinale":2,"Romy Schneider":2,"Gina Lollobrigida":2,"Debbie Reynolds":2,"Elizabeth Taylor":2,"Bud Spencer":2,"Paul Newman":2,"Charles Bronson":2,"Sean Connery":2,"Yul Brynner":2,"Gene Hackman":2,"Marcello Mastroianni":2,"Mary Pickford":2,"Sarah Bernhardt":2,"Humphrey Bogart":2,"Greta Garbo":2,"Ingrid Bergman":2,"James Dean":2,"Hedy Lamarr":2,"Andrew the Apostle":2,"Matthew the Apostle":2,"Saint Nicholas":2,"James, son of Zebedee":2,"Mark the Evangelist":2,"James, brother of Jesus":2,"Saint Stephen":2,"Thomas the Apostle":2,"Luke the Evangelist":2,"John the Baptist":2,"Saint Peter":2,"Martin of Tours":2,"Anthony of Padua":2,"Justin Martyr":2,"Pocahontas":2,"Anne Frank":2,"Edgar de Wahl":2,"Howard Carter":2,"Draco":2,"Deborah":2,"Roland":2,"Hattori Hanzō":2,"Charlotte Corday":2,"Erich Mielke":2,"Benedict Arnold":2,"Sejanus":2,"Hafizullah Amin":2,"Lon Nol":2,"Erich Honecker":2,"Walter Ulbricht":2,"Todor Zhivkov":2,"Lucrezia Borgia":2,"Marie de' Medici":2,"Margaret of Valois":2,"Axel von Fersen the Younger":2,"Eugène de Beauharnais":2,"Empress Matilda":2,"Edward VII":2,"Albert, Prince Consort":2,"Heshen":2,"Aristotle Onassis":2,"Joseph Goebbels":2,"Karl Dönitz":2,"Wilhelm Keitel":2,"Alfred Jodl":2,"Joachim von Ribbentrop":2,"Lavrentiy Beria":2,"Ernst Röhm":2,"Cesare Borgia":2,"Emperor Taishō":2,"Emperor Meiji":2,"Victor Emmanuel II of Italy":2,"Harald Bluetooth":2,"Leif Erikson":2,"Erik the Red":2,"Vercingetorix":2,"Spartacus":2,"William Wallace":2,"Giacomo Casanova":2,"Howard Hughes":2,"Ivan the Terrible":2,"Hatshepsut":2,"Musa I of Mali":2,"Haile Selassie":2,"Pope Francis":2,"Tutankhamun":1,"Caligula":1,"Commodus":1,"Nero":1,"Kim Jong-il":1,"Nicolae Ceaușescu":1,"Ferdinand Marcos":1,"Pol Pot":1,"Leonid Brezhnev":1,"Saparmurat Niyazov":1,"Ivana Trump":1,"Grace Kelly":1,"Mata Hari":1,"Bernie Madoff":1,"O. J. Simpson":1,"Alois Hitler":1,"Carlo Buonaparte":1,"Lady Jane Grey":1,"Marie Antoinette":1,"Prince Philip, Duke of Edinburgh":1,"Rudolf, Crown Prince of Austria":1,"Archduke Franz Ferdinand of Austria":1,"Harold Harefoot":1,"Princess Alice of Battenberg":1,"Alexandra Feodorovna":1,"Queen Elizabeth The Queen Mother":1,"Marie Thérèse of France":1,"Grand Duchess Anastasia Nikolaevna of Russia":1,"Princess Sophie of Bavaria":1,"Margot Honecker":1,"Nicu Ceaușescu":1,"Sophia of Prussia":1,"Jean-Bédel Bokassa":1,"Francisco Macías Nguema":1,"Ieng Thirith":1,"Ieng Sary":1,"Son Sen":1,"Ratko Mladić":1,"Alexandre de Beauharnais":1,"Liu Shan":1,"Toyotomi Hideyori":1,"Babrak Karmal":1,"Pope John Paul I":1,"Pope Urban VII":1,"Pope Leo XI":1,"Pope Pius III":1,"Pope Pius VIII":1,"Saint Timothy":1,"Jude the Apostle":1,"Matthias the Apostle":1,"Saint Lucy":1,"Saint Valentine":1,"Saint Lawrence":1,"Pope Linus":1,"Jesus":4,"Muhammad":4,"Gautama Buddha":4,"Confucius":4,"Napoleon":4,"Albert Einstein":4,"Isaac Newton":4,"Leonardo da Vinci":4,"William Shakespeare":4,"Alexander the Great":4,"Qin Shi Huang":4,"Genghis Khan":4,"Julius Caesar":4,"Karl Marx":4,"Aristotle":4,"Charles Darwin":4,"Plato":4,"Socrates":4,"Ludwig van Beethoven":4,"Wolfgang Amadeus Mozart":4,"Galileo Galilei":4,"Marie Curie":4,"Laozi":4,"Pablo Picasso":4,"Michelangelo":4,"Nikola Tesla":4,"Nicolaus Copernicus":4,"Li Bai":4,"Zhuge Liang":4,"Emperor Taizong of Tang":4,"Homer":4,"Archimedes":4,"Sun Tzu":4,"Sima Qian":4,"Du Fu":4,"Su Shi":4,"Johann Sebastian Bach":4,"Immanuel Kant":4,"Leo Tolstoy":4,"Dante Alighieri":4,"René Descartes":4,"Charlemagne":4,"Alan Turing":4,"Johann Wolfgang von Goethe":4,"Fyodor Dostoevsky":4,"Raphael":4,"Rembrandt":4,"Hannibal":4,"Cyrus the Great":4,"Euclid":4,"Wang Xizhi":4,"Gottfried Wilhelm Leibniz":4,"Carl Friedrich Gauss":4,"Johannes Kepler":4,"Leonhard Euler":4,"James Clerk Maxwell":4,"Michael Faraday":4,"Mahatma Gandhi":4,"Abraham Lincoln":4,"George Washington":4,"Thomas Aquinas":4,"Avicenna":4,"Max Planck":4,"Niels Bohr":4,"Ibn al-Haytham":4,"Al-Khwarizmi":4,"Miguel de Cervantes":4,"Peter the Great":4,"Akbar":4,"Ashoka":4,"Mehmed the Conqueror":4,"Suleiman the Magnificent":4,"Saladin":4,"Timur":4,"Antoine Lavoisier":4,"Louis Pasteur":4,"Dmitri Mendeleev":4,"Adam Smith":4,"Friedrich Nietzsche":4,"Georg Wilhelm Friedrich Hegel":4,"Bernhard Riemann":4,"Han Xin":4,"Henri Poincaré":4,"Pierre-Simon Laplace":4,"David Hilbert":4,"John von Neumann":4,"Srinivasa Ramanujan":4,"Kurt Gödel":4,"Richard Feynman":4,"Werner Heisenberg":4,"Erwin Schrödinger":4,"Paul Dirac":4,"Emmy Noether":4,"Sejong the Great":4,"Subutai":4,"Nelson Mandela":4,"Winston Churchill":4,"Martin Luther":4,"Sigmund Freud":4,"Vincent van Gogh":4,"Claude Monet":4,"Frédéric Chopin":4,"Victor Hugo":4,"Ernest Rutherford":4,"Enrico Fermi":4,"Joseph-Louis Lagrange":4};
const famousMeritCache=new Map();
function famousMerit(id){
  if(id===CHIANG_ID||id===BUFFETT_ID)return 4;
  if(famousMeritCache.has(id))return famousMeritCache.get(id);
  const row=historicalById.get(id),order=famousOrder(id);
  let m=row?FAMOUS_MERIT_BY_NAME[row[16]]:undefined;
  if(m===undefined&&row){const cat=row[2];m=/^Pope /.test(row[16])?2:cat===4?2:cat===2?(order<600?3:2):cat===3?(order<1000?3:2):3;}
  m??=3;famousMeritCache.set(id,m);return m;
}
// a person's two best talents sit inside their own rarity: a UR genius can be among history's top ten, an SR figure cannot
const signatureRank=(id,order,k)=>{
  const m=famousMerit(id),h=id+k*7919;
  if(m>=4)return 1+h%(order<10?10:order<200?100:1000);
  return [0,1e7,1e5,1e3][m]+1+h%([0,9e8,9.9e6,9.9e4][m]);
};
function famousTalents(id,birth,categoryIndex,occupation,existing){
  const order=famousOrder(id),merit=famousMerit(id),count=merit<4?[0,3,5,7][merit]:order<10?14:order<100?11:order<900?8:6;
  // below UR, only the two signature talents reach the card's own rarity; every other talent sits at least one rarity lower
  const below=merit<4?RARITIES[merit].threshold+1:0;
  const r=randomFor(id,0x7a1e57),out=[],taken=new Set();
  const pool=famousPool(categoryIndex,occupation).filter(i=>(ABILITIES[i].since??-1e9)<=birth+30&&(ABILITIES[i].until??1e9)>birth);
  // the first pool entry is always the person's best talent, the second their next best
  const sig=[signatureRank(id,order,0),signatureRank(id,order,1)].sort((a,b)=>a-b);if(sig[1]===sig[0])sig[1]++;
  pool.slice(0,2).forEach((i,k)=>{const rank=sig[k];out.push({i,rank,tier:tierForRank(rank)});taken.add(i);});
  for(const tag of existing)if(!taken.has(tag.i)&&out.length<count){const rank=Math.max(tag.rank,sig[1]+1+tag.i,below);out.push({...tag,rank,tier:tierForRank(rank)});taken.add(tag.i);}
  // the rest spread across every rarity, rarest least often
  for(const i of pool.slice(2)){
    if(out.length>=count)break;if(taken.has(i))continue;taken.add(i);
    const roll=r(),rank=roll<.08?1+Math.floor(r()*1000):roll<.3?1001+Math.floor(r()*99000):roll<.65?100001+Math.floor(r()*9.8e6):2e7+Math.floor(r()*9.7e8);
    const kept=Math.max(rank,sig[1]+1+i,below);out.push({i,rank:kept,tier:tierForRank(kept)});
  }
  return out;
}
// Adult deaths follow a Gompertz law (mortality doubling roughly every 7 years), conditioned on reaching 15.
const GOMPERTZ_B=.1,GOMPERTZ_MODE_SHIFT=5.5;
function gompertzAge(mean,u){
  const c=Math.exp(-GOMPERTZ_B*(mean+GOMPERTZ_MODE_SHIFT));
  return Math.log(Math.exp(15*GOMPERTZ_B)-Math.log(u)/c)/GOMPERTZ_B;
}
function gompertzSurvival(years,mean){
  if(years<=15)return 1;
  const c=Math.exp(-GOMPERTZ_B*(mean+GOMPERTZ_MODE_SHIFT));
  return Math.exp(-c*(Math.exp(GOMPERTZ_B*years)-Math.exp(15*GOMPERTZ_B)));
}
function baseIdentityOf(id){
  const row=historicalById.get(id);
  if(row)return historicalIdentity(row);
  const rng=randomFor(id,0x243f6a88);
  const i=BIRTH_PERIODS.findIndex(period=>id<=period.last);
  const {epoch}=BIRTH_PERIODS[i];
  const [,,,,,underFive,young,adultMean]=epoch;
  const birthMonth=monthOfBirth(id,i);
  const birth=Math.floor(birthMonth/12),month=birthMonth-birth*12;
  const region=weighted(REGIONAL_WEIGHTS[i].map((weight,index)=>[weight,REGIONS[index]]),rng);
  const profile=nationalProfile(culturalProfile(region,birth,rng),region,birth,randomFor(id,0x6e47a1c3));
  const female=rng()<.491;
  const name=profileName(profile,female,birth,rng,id);
  const roll=rng();
  let life;
  if(roll<underFive)life=1+Math.floor(59*rng()**2);
  else if(roll<underFive+young)life=60+Math.floor(120*rng()*(.8+.2*rng()));
  else life=clamp(Math.round(12*gompertzAge(adultMean+(female?1.8:-1.8),Math.max(1e-12,rng()))),180,122*12);
  const maxAge=Math.min(life-1,PRESENT_MONTH-birthMonth);
  return {id,name,birth,month,birthMonth,maxAge,life,region,place:profile.place,female,profile:profile.key,birthPeriod:i};
}
const CHIANG_ROLES=[[1906,'学生'],[1911,'军人'],[1924,'军校校长'],[1926,'统帅'],[1928,'国民政府主席'],[1937,'统帅'],[1943,'国民政府主席'],[1948,'总统']];
const WU_ZETIAN_ROLES=[[637,'才人'],[649,'尼姑'],[652,'昭仪'],[655,'皇后'],[684,'皇太后'],[690,'皇帝']];
function gradeSnapshot(identity,age){
  const {id,birth,month,profile,life}=identity;
  const year=birth+Math.floor((month+age)/12);
  const historical=identity.historical;
  const datedRole=id===CHIANG_ID?CHIANG_ROLES.findLast(([since])=>year>=since)?.[1]:historical?.qid==='Q9738'?WU_ZETIAN_ROLES.findLast(([since])=>year>=since)?.[1]:null;
  const role=datedRole??(historical&&age>=216?historical.title:
    historical&&age>=168?'青少年':professionFor(profile,year,age,randomFor(id,0xc3194a51)));
  const aptitude=historical?null:aptitudeFor(identity);
  const tags=historical?historical.tags:abilities(identity,age,year,aptitude);
  let career=professionContext(identity,year,age,role);
  const talent=historical?null:careerTalent(tags,year,age);
  if(talent&&!talent.fits.test(career.role)&&randomFor(id,0x2c1f6b3d)()<.4)career={...career,role:talent.job};
  const attributes=attributesFor(identity,age,year,career,tags,aptitude);
  const x=attributes.targetX??cardX(attributes,tags,life,!!historical),score=scoreForX(x),tier=tierForX(x);
  return {year,career,attributes,tags,x,score,tier};
}
function rarityAt(identity,age){
  return SPECIAL_PEOPLE[identity.id]?4:gradeSnapshot(identity,age).tier;
}
function snapshot(identity,age){
  const {profile,life}=identity;
  const {year,career,attributes,tags,x,score,tier}=gradeSnapshot(identity,age);
  const wish=wishFor(identity,age,year,attributes);
  const art=year>=1950?'modern':PROFILES[profile][3];
  return specialSnapshot({...identity,nation:originOf(identity)[0],era:eraFor(identity),year,age,remaining:life===null?null:life-age,role:career.role,wish:wish?.text,wishKind:wish?.kind,wishId:wish?.id??0,attributes,tags,x,score,tier,art});
}
// A few hand-made cards: fixed age, rarity UR, chosen talents. Two of them are prehistoric people with oddly familiar names.
const SPECIAL_PEOPLE={
  11451419198:{age:288,life:61*12,role:'说书人',attr:[88,96,118,152,128,92],tags:[['讲故事',4],['舞蹈',4],['歌唱',3],['运动模仿',3],['感染力',3],['口音模仿',2],['情绪感知',2],['幽默感',2]]},
  1635859085:{name:'埃伦·里福·马斯可',latin:'Elun Reef Musko',female:false,age:480,life:83*12,role:'制石人',attr:[72,166,58,171,62,124],tags:[['好奇心',4],['创意联想',4],['胆量',3],['毅力',3],['投掷准度',3],['制器',3],['抽象思维',2],['好胜心',2],['工作记忆',2]]},
  4469487301:{name:'唐纳多·约翰·特朗朴',latin:'Donuld Jon Trumpp',female:false,age:840,life:96*12,role:'交换货物的行商',attr:[96,118,104,176,74,142],tags:[['口才',4],['说服力',4],['感染力',3],['交易',3],['协商',3],['营造',3],['好胜心',3],['胆量',2],['抗压力',2]]},
};
for(const sp of Object.values(SPECIAL_PEOPLE))if(sp.latin)NAME_LATIN.set(sp.name,sp.latin);
function identityOf(id){
  const base=baseIdentityOf(id),sp=SPECIAL_PEOPLE[id];
  return sp?{...base,...(sp.name?{name:sp.name}:{}),...(sp.female!==undefined?{female:sp.female}:{}),life:sp.life,maxAge:sp.life}:base;
}
function specialSnapshot(p){
  const sp=SPECIAL_PEOPLE[p.id];if(!sp)return p;
  const attributes=p.attributes.map((a,i)=>{const rank=rankForScore(sp.attr[i]);return {...a,score:sp.attr[i],rank,scoreRank:rank,tier:tierForRank(rank)};});
  const tags=sp.tags.map(([name,tier],k)=>({i:ABILITY_INDEX_BY_NAME.get(name),rank:Math.max(1,Math.floor(RARITIES[tier].threshold*(.3-k*.02))),tier}));
  const x=TIER_X[4]*.4; // just inside UR, like a famous person's card
  return {...p,role:sp.role,attributes,tags,x,score:scoreForX(x),tier:4};
}
function drawSnapshot(identity){
  const value=crypto.getRandomValues(new Uint32Array(1))[0]/4294967296;
  const fixed=SPECIAL_PEOPLE[identity.id]?.age;
  return snapshot(identity,fixed??Math.floor(value*(identity.maxAge+1)));
}
function drawPerson(id=drawId()){return drawSnapshot(identityOf(id));}
const personKey=p=>p.id+':'+p.age;
function loadPerson(key){
  const [id,age]=key.split(':').map(Number);
  const identity=identityOf(id);
  return snapshot(identity,clamp(age,0,identity.maxAge));
}

const PHYSICAL_TRAITS=new Set(['耐力','爆发力','身体协调','反应速度','运动模仿']);
const COGNITIVE_TRAITS=new Set(['空间推理','数量直觉','情景记忆','语言习得','图案辨识','创意联想','专注力']);
const PHYSICAL_SKILLS=new Set(['攀登','游泳','舞蹈','驾驭','弓术','摔跤','武术','篮球','乒乓球','足球','拳击','运动训练']);
const COGNITIVE_SKILLS=new Set(['算术','几何','天文观测','实验设计','编程','数据分析','会计','制图','翻译','导航','软件架构','芯片设计','计算机图形','飞行导航','数据可视化','机器学习','自动化','网页开发']);
const PHYSICAL_INNATE=ABILITIES.filter(ability=>PHYSICAL_TRAITS.has(ability.name));
const COGNITIVE_INNATE=ABILITIES.filter(ability=>COGNITIVE_TRAITS.has(ability.name));
const PHYSICAL_ABILITY_INDICES=ABILITIES.flatMap(({name},i)=>PHYSICAL_TRAITS.has(name)||PHYSICAL_SKILLS.has(name)?[i]:[]);
const HISTORICAL_FAME_UR=900;
const HISTORICAL_FAME_INDEX=new Map(HISTORICAL_FAME_ORDER.map((id,i)=>[id,i]));
const historicalFame=new Map(HISTORICAL_FAME_ORDER.map((id,i)=>[
  id,i<HISTORICAL_FAME_UR?i+1:RARITIES[4].threshold+i-HISTORICAL_FAME_UR+1,
]));
historicalFame.set(BUFFETT_ID,937);
const percentileOfRank=rank=>(TOTAL-rank)*100/TOTAL;
const rankForPercentile=pct=>clamp(Math.round(TOTAL*(1-pct/100)),1,TOTAL);
const tierForRank=rank=>RARITIES.findLastIndex(rarity=>rank<=rarity.threshold);
function rankForScore(score){
  if(score<99)return rankForPercentile(score+.25);
  return Math.max(1,Math.floor(RARITIES[1].threshold*10**((99-score)/10)));
}
function aptitudeInputs(identity){
  const index=BigInt(identity.id-1);
  const ranks=ATTRIBUTES.map(attribute=>rankAt(attribute,index));
  const means=[PHYSICAL_INNATE,COGNITIVE_INNATE].map(group=>
    group.reduce((sum,ability)=>sum+percentileOfRank(rankAt(ability,index)),0)/group.length,
  );
  const lifeYears=identity.life===null?null:identity.life/12;
  const adultMean=identity.birthPeriod===undefined?63:BIRTH_PERIODS[identity.birthPeriod].epoch[7];
  const physicalLife=lifeYears===null?0:lifeYears<15?-7:clamp((lifeYears-adultMean)*.62,-12,19);
  const longevityFloor=lifeYears===null?0:
    lifeYears>=120?92:lifeYears>=110?79:lifeYears>=100?60:lifeYears>=90?43:lifeYears>=80?23:0;
  return {
    ranks,longevityFloor,
    physical:percentileOfRank(ranks[0])+physicalLife+(means[0]-50)*.38,
    cognitive:percentileOfRank(ranks[1])+(means[1]-50)*.62,
  };
}
function aptitudeFor(identity){
  const inputs=aptitudeInputs(identity);
  return {
    ranks:inputs.ranks,
    fitness:Math.max(inputs.longevityFloor,Math.min(98.8,attributePercentile(0,inputs.physical))),
    thinking:Math.min(98.8,attributePercentile(1,inputs.cognitive)),
  };
}
function traitFloor(tags,traits,skills,physical,seedRank=TOTAL/2){
  let pct=0;
  for(const tag of tags){
    const {name}=ABILITIES[tag.i],innate=traits.has(name);
    if(!innate&&!skills.has(name))continue;
    const direct=physical&&['耐力','爆发力','身体协调'].includes(name);
    const floor=(direct?[0,76,90,97,99.2]:innate?[0,69,84,94,97.5]:[0,62,77,88,95])[tag.tier];
    const variation=(Math.min(98.8,Math.max(0,99.6-floor)))*percentileOfRank(seedRank)*.003;
    pct=Math.max(pct,floor+variation);
  }
  return pct;
}

const AGRARIAN=AGRARIAN_WORK;
const PUBLIC_ROLE=/作者|学者|官员|说书|艺人|演员|歌手|音乐|记者|编辑|运动员|创作者|教师|研究|医者|商人|商贩|行商|掌柜|店主|书吏|抄写/;
const LARGE_AUDIENCE=/作者|记者|艺人|演员|歌手|音乐|运动员|创作者|官员/;
const WRITTEN_CULTURES=new Set(['korea','eastafrica','turkish','russian','british','iberian','italian','french','brazil','vietnam','thai','filipino','southasiaMuslim','chinaEarly','chinaImperial','chinaModern','japan','india','tamil','iran','persian','west','westAncient','mediterranean','egypt','nileLate','europe','north','spanish','swahili','indoModern','southeast']);
function professionContext(identity,year,age,originalRole){
  if(identity.historical)return {role:originalRole,urban:false};
  const rng=randomFor(identity.id,0x5279d8ef);
  const farming=AGRARIAN.test(originalRole);
  const urbanChance=year>=2000?.59:year>=1950?.44:year>=1850?.28:year>=1500?.17:year>=0?.10:year>=-3000?.065:0;
  const urban=rng()<urbanChance*(farming?.34:1);
  if(age<216||!urban||rng()>.43)return {role:originalRole,urban};
  const choices=year>=2005?jobTable('教师*5/小店店主*5/商人*4/工程师*3/公务员*3/会计*2/程序员*2/医师*1.5/研究人员*1.5/设计师*1.5/律师*1/记者*1/编辑*1/网络创作者*.8/音乐人*.5/演员*.4/运动员*.4'):
    year>=1920?jobTable('教师*5/店主*5/商人*4/职员*4/工程师*2/会计*2/医师*1.5/律师*1/记者*1/编辑*1/音乐人*.5/演员*.4/运动员*.4'):
    year>=1500?jobTable('商贩*5/商人*3/掌柜*3/医者*1.5/书吏*1.5/说书人*.6/学者*.8/印刷工*.6'):
    year>=-3000&&WRITTEN_CULTURES.has(identity.profile)?jobTable('市集商贩*5/手艺人*5/书吏*1.2/医者*1/抄写员*.8/行商*2/学者*.5'):
    jobTable('交换货物的行商/手艺人/搬运工');
  return {role:weighted(choices,rng),urban};
}
function fameExposure(year,age,{role,urban},rank,looks=50){
  const time=year>=2005?40:year>=1995?33:year>=1950?23+(year-1950)*.19:
    year>=1800?10+(year-1800)*.08:year>=1450?6+(year-1450)*.01:year>=0?2+(year/1450)*4:year>=-3500?1:0;
  const publicRole=PUBLIC_ROLE.test(role),largeAudience=LARGE_AUDIENCE.test(role);
  const isolated=!urban&&AGRARIAN.test(role);
  const career=age<72?-11:age<216?-6:Math.min(9,(age-216)/75);
  const reach=urban?9:isolated?-9:0;
  const imageReach=year>=1920&&/演员|歌手|创作者/.test(role)?(looks-50)*.11:0;
  const occupation=(largeAudience?19:publicRole?12:0)+imageReach;
  return {score:percentileOfRank(rank)*.72+time+career+reach+occupation,publicRole,largeAudience,isolated};
}
function ordinaryFameRank(rank,year,age,exposure){
  const historicalSSR=HISTORICAL_FAME_ORDER.length-HISTORICAL_FAME_UR;
  const urbanCareer=exposure.publicRole||exposure.score>=92;
  if(age>=180&&!(year<1450&&exposure.isolated)){
    const penalty=year>=1995?(urbanCareer?1:4):year>=1800?(urbanCareer?2:12):(urbanCareer?3:35);
    const tail=rank*penalty;
    if(tail<=RARITIES[1].threshold){
      return tail+HISTORICAL_FAME_UR+(tail>RARITIES[4].threshold-HISTORICAL_FAME_UR?historicalSSR:0);
    }
  }
  return rankForPercentile(Math.min(98.95,attributePercentile(2,exposure.score)));
}
const SPORTS_OCCUPATIONS=new Set(['AMERICAN FOOTBALL PLAYER','ATHLETE','BASEBALL PLAYER','BASKETBALL PLAYER','BOXER','CRICKETER','CYCLIST','DANCER','GYMNAST','MARTIAL ARTS','SOCCER PLAYER','SWIMMER','TABLE TENNIS PLAYER','TENNIS PLAYER','WRESTLER']);
const RESEARCH_OCCUPATIONS=new Set(['ANTHROPOLOGIST','ARCHAEOLOGIST','ASTRONOMER','BIOLOGIST','CHEMIST','COMPUTER SCIENTIST','ECONOMIST','LINGUIST','MATHEMATICIAN','PHYSICIST','POLITICAL SCIENTIST','PSYCHOLOGIST','SOCIOLOGIST']);
const HISTORICAL_SKILLS={
  'ACTOR':'电影表演','ARCHITECT':'营造','BASKETBALL PLAYER':'篮球','BIOLOGIST':'实验设计','BOXER':'拳击','CHEMIST':'实验设计',
  'COMPOSER':'作曲','COMPUTER SCIENTIST':'编程','DANCER':'舞蹈','DIPLOMAT':'协商','FILM DIRECTOR':'导演',
  'HISTORIAN':'文献整理','JOURNALIST':'新闻采访','MARTIAL ARTS':'武术','MUSICIAN':'乐器演奏','PAINTER':'绘画','PILOT':'飞行',
  'SCULPTOR':'雕刻','SINGER':'歌唱','SOCCER PLAYER':'足球','SWIMMER':'游泳','TABLE TENNIS PLAYER':'乒乓球','WRITER':'写作','WRESTLER':'摔跤',
};
const ABILITY_INDEX=new Map(ABILITIES.map(({name},i)=>[name,i]));
function historicalSkillIndex(historical){
  const name=historical.title.includes('武术家')?'武术':HISTORICAL_SKILLS[historical.occupation];
  return ABILITY_INDEX.get(name);
}
function legacyHistoricalAbilities({id,historical},age,year){
  if(id===CHIANG_ID)return historical.attributeTags;
  const i=historicalSkillIndex(historical),ability=ABILITIES[i];
  if(!ability||year<ability.since||year>=ability.until||age<ability.minAge+72||historical.attributeTags.some(tag=>tag.i===i))return historical.attributeTags;
  const order=famousOrder(id),rank=signatureRank(id,order,2)+(order<10?10:order<200?100:order<900?1000:5000);
  return historical.attributeTags.concat({i,rank,tier:tierForRank(rank)}).sort((a,b)=>a.rank-b.rank);
}
const HISTORICAL_MIND=[97,95,82,86,85,77,68];
const HISTORICAL_CASES={
  Q859:{body:122},Q913:{body:108},Q91:{body:112},Q8479:{body:124},Q3044:{body:112},Q720:{body:118},Q8409:{body:118}, // known for size, strength or a soldier's life
  Q5588:{body:[18,24]},Q8007:{body:[39,28]}, // an accident at 18; polio at 39
  Q762:{body:108,looks:115},Q42786:{looks:142},Q106529:{looks:140},Q34851:{looks:142},X89299638955:{looks:138},Q5679:{looks:122},Q36107:{body:146}, // famous looks and build
  Q4604:{body:118,why:{0:'身材高大，精通射箭和驾车，活到七十多岁。'},source:'https://en.wikipedia.org/wiki/Confucius'},
  Q937:{mind:154,why:{1:'创立相对论，并因光电效应定律获诺贝尔物理学奖。'},source:'https://www.nobelprize.org/prizes/physics/1921/einstein/facts/'},
  Q7186:{mind:151,why:{1:'研究放射性，分别获得诺贝尔物理学奖和化学奖。'},source:'https://www.nobelprize.org/prizes/chemistry/1911/marie-curie/facts/'},
  Q17714:{mind:147,body:[21,20],luck:86,why:{0:'成年后患运动神经元病，行动能力逐步受限。',1:'在黑洞物理与宇宙学研究中取得重要成果。',5:'确诊后仍继续生活和研究数十年。'},source:'https://www.cai.cam.ac.uk/stephen-hawking-caius-speech'},
  Q16397:{body:143,why:{0:'少年时代开始习武，成年后从事武术教学和动作电影。'},source:'https://brucelee.com/bruce-lee/'},
  Q4616:{looks:146,luck:36,why:{4:'她的银幕形象成为二十世纪流行文化的一部分。',5:'获得广泛的事业机会，36 岁时去世。'},source:'https://www.smithsonianmag.com/arts-culture/just-the-right-touch-73544002/'},
  Q38203:{mind:109,luck:39,why:{1:'幼年失去视听能力后，学会多种沟通方式并从事写作。',5:'幼年失去视听能力，后来得到安妮·沙利文长期指导。'},source:'https://www.afb.org/about-afb/history/online-museums/helen-keller-museum/childhood'},
  Q8023:{luck:46,why:{5:'生平有超过 27 年在狱中度过，获释后出任南非总统。'},source:'https://www.nelsonmandela.org/trials-and-prison-chronology'},
  Q5582:{luck:32,why:{5:'生前经历健康困扰，艺术声誉主要在身后扩大。'},source:'https://www.vangoghmuseum.nl/en/art-and-stories/stories/vincents-illness-and-the-healing-power-of-art'},
};
function historicalAgeBoundaries({id,historical,birthMonth,maxAge}){
  const profile=historicalProfile(id);
  if(profile){
    const [,changes,talents,wishes]=profile;
    const points=[...changes.map(change=>change[0]),...talents.map(tag=>tag[2]),...wishes.map(wish=>wish[0])];
    return [0,...new Set(points.filter(age=>age>0&&age<=maxAge)),maxAge+1].sort((a,b)=>a-b);
  }
  const skill=ABILITIES[historicalSkillIndex(historical)];
  const biography=HISTORICAL_CASES[historical.qid];
  const milestones=[];
  if(skill)milestones.push(Math.max(skill.minAge+72,skill.since*12-birthMonth),skill.until*12-birthMonth);
  if(Array.isArray(biography?.body))milestones.push(biography.body[0]*12);
  if(biography?.looks!==undefined)milestones.push(16*12);
  return [0,...new Set(milestones.filter(age=>age>0&&age<=maxAge).sort((a,b)=>a-b)),maxAge+1];
}
const HISTORICAL_ATTRIBUTE_BASIS=[
  '参考生平寿命、职业的身体要求与相关专长。',
  '参考本人职业、公开成就与相关专长。',
  '参考生平记载中的际遇与心境。',
  '参考 Pantheon 历史知名度及在人物卡名单中的次序。',
  '参考画像、照片与同时代人的描述。',
  '参考所处年代、寿命及有记录的重要际遇。',
];
const FAMOUS_WARRIORS=new Set(['项羽','吕布','关羽','张飞','赵云','马超','典韦','许褚','李存孝','霍去病','李广','薛仁贵','尉迟恭','秦琼','岳飞','常遇春','斯巴达克斯','列奥尼达一世','阿喀琉斯','亚历山大大帝','理查一世','汉尼拔','冉闵','高长恭','罗成','杨再兴','戚继光','宫本武藏','本多忠胜','真田幸村','源义经','乙支文德','西莫·海耶','萨拉丁','贝尔特朗·杜·盖克兰','威廉·华莱士','罗伯特一世','贞德','圣女贞德','图帕克·阿马鲁']);
function historicalCardTarget(id,merit){
  if(id===CHIANG_ID)return SCORE_A*SCORE_Q**6.2;
  if(id===BUFFETT_ID)return SCORE_A*SCORE_Q**6.9;
  if(id===88284372141||id===87801627524)return SCORE_A*SCORE_Q**6.2; // Adolf Hitler and Joseph Stalin, card score only.
  const count=HISTORICAL_FAME_ORDER.length,order=HISTORICAL_FAME_INDEX.get(id)??count;
  const [lo,hi]=[[0,0],[104,118],[121,138],[141,158],[161,174]][merit];
  const score=Math.min(hi,lo+(hi-lo)*(1-Math.log(order+1)/Math.log(count))+randomFor(id,0x5c0e)()*3);
  return SCORE_A*SCORE_Q**((score-100)/10);
}
function historicalAttributes(identity,age){
  const profile=historicalProfile(identity.id);
  if(profile){
    const [base,changes,,,basis,source]=profile;
    const scores=base.slice();
    for(const [fromAge,axis,score] of changes){
      if(fromAge>age)break;
      if(axis!==0)scores[axis]=score;
    }
    const list=ATTRIBUTES.map(({name},i)=>{
      if(i===3){
        // Historically curated profiles share the original fame rankings.
        const rank=identity.id===CHIANG_ID?rankForScore(169):historicalFame.get(identity.id);
        return {name,rank,scoreRank:rank,score:scoreForRank(rank),tier:tierForRank(rank),
          basis:HISTORICAL_ATTRIBUTE_BASIS[i],source:null};
      }
      const rank=rankForScore(scores[i]);
      return {name,rank,scoreRank:rank,score:scores[i],tier:tierForRank(rank),basis,source};
    });
    list.targetX=historicalCardTarget(identity.id,famousMerit(identity.id));
    return list;
  }
  if(identity.id===CHIANG_ID){
    const values=[87,126,42,169,65,91];
    const notes=['参考军事训练与较长寿命，未设定为顶尖体能。','参考军政组织与权力协调能力，同时考虑重大决策的局限。','游戏估值：长期政治与战争压力，无法直接测量个人幸福。','参考其在二十世纪中国近现代史中的广泛知名度。','游戏估值，依据历史照片。','游戏估值：较长寿命与政治际遇，亦经历重大挫折。'];
    const list=ATTRIBUTES.map(({name},i)=>{const rank=rankForScore(values[i]);return {name,rank,scoreRank:rank,score:values[i],tier:tierForRank(rank),basis:notes[i],source:null};});
    list.targetX=SCORE_A*SCORE_Q**6.2;
    return list;
  }
  const {id,historical:{qid,occupation,categoryIndex,looksEstimate,happyEstimate},life,birth,birthMonth}=identity;
  const year=Math.floor((birthMonth+age)/12);
  const tags=legacyHistoricalAbilities(identity,age,year);
  const referenceAge=Math.min(30*12,identity.maxAge);
  const bodyTags=legacyHistoricalAbilities(identity,referenceAge,Math.floor((birthMonth+referenceAge)/12));
  const custom=HISTORICAL_CASES[qid]??{};
  const years=life===null?null:life/12;
  const sports=SPORTS_OCCUPATIONS.has(occupation);
  const active=sports||categoryIndex===3||['ASTRONAUT','EXPLORER','PILOT'].includes(occupation);
  const baselineBody=years===null?56:clamp(57+(years-60)*.49,42,96);
  // Commanders before the modern era rode and fought with their troops; the famous fighters among them were exceptional.
  const generalBody=categoryIndex!==3?0:FAMOUS_WARRIORS.has(identity.name)?128+randomFor(id,0x6b0d)()*12:birth<1800?100+randomFor(id,0x6b0d)()*14:84+randomFor(id,0x6b0d)()*10;
  const sportsBody=!sports?0:/RACING/.test(occupation)?96+randomFor(id,0x5b1d)()*8:(famousMerit(id)>=3?128:114)+randomFor(id,0x5b1d)()*12; // champions are among the fittest people who ever lived
  const trainedBody=Math.max(baselineBody,sports?sportsBody:active?76:0,generalBody,traitFloor(bodyTags,PHYSICAL_TRAITS,PHYSICAL_SKILLS,true));
  const body=typeof custom.body==='number'?custom.body:trainedBody;
  const merit=famousMerit(id),mindFloor=merit>=4?HISTORICAL_MIND[categoryIndex]:merit===3?HISTORICAL_MIND[categoryIndex]-8:merit===2?Math.min(HISTORICAL_MIND[categoryIndex]-18,70):56;
  const mind=Math.max(mindFloor,RESEARCH_OCCUPATIONS.has(occupation)?(merit>=3?101:84):0,
    ['CHESS PLAYER','INVENTOR','ENGINEER','PHILOSOPHER'].includes(occupation)?103:0,
    ['ARCHITECT','COMPOSER','WRITER','HISTORIAN','LAWYER','DIPLOMAT'].includes(occupation)?87:0,
    traitFloor(tags,COGNITIVE_TRAITS,COGNITIVE_SKILLS,false));
  const contemporaryLife=birth>=1900?69:birth>=1750?62:55;
  const luck=years===null?50:clamp(50+(years-contemporaryLife)*.52,22,90);
  // Looks and happiness come from recorded descriptions where they exist; otherwise from the life itself plus individual variation.
  const jitter=(salt,span)=>(randomFor(id,salt)()-.5)*span;
  const happy=happyEstimate??clamp(50+(years===null?0:(years-contemporaryLife)*.25)-(years!==null&&years<35?10:0)+jitter(0x4a17,24),15,85);
  const looks=looksEstimate??clamp(52+jitter(0x10c5,28)+(birth>=1900&&['ACTOR','SINGER','DANCER'].includes(occupation)?16:0),25,88);
  const scores=[body,custom.mind??mind,happy,0,age>=16*12?(custom.looks??looks):clamp(looks,30,70),Math.min(custom.luck??luck,luckCap(life))];
  const raw=scores.map((score,i)=>i===3?historicalFame.get(id):rankForScore(Math.floor(score)));
  // Intellect and physique cannot sit far below the talents that depend on them.
  for(const [slot,set,material] of [[1,MIND_TALENTS,tags],[0,BODY_TALENTS,bodyTags]]){
    const ranks=material.filter(tag=>set.has(tag.i)&&tag.tier===4).map(tag=>tag.rank).sort((a,b)=>a-b);
    if(ranks.length>=2)raw[slot]=Math.min(raw[slot],ranks[1]*30);
    else if(ranks.length===1)raw[slot]=Math.min(raw[slot],ranks[0]*400);
  }
  const target=historicalCardTarget(id,merit);
  // The rarity is set by merit alone; the numbers shown are the person's own estimates, unscaled.
  const list=ATTRIBUTES.map(({name},i)=>{
    // Shown values are the historical estimates; the card score uses the pulled-up ranks so every famous card stays UR.
    // when the card is pulled down, what is shown comes down with it: no more brilliant numbers on a modest card
    const rank=raw[i],scoreRank=rank;
    const note=(i===4&&age<16*12)||(i===0&&Array.isArray(custom.body))?null:custom.why?.[i];
    return {name,rank,scoreRank,score:scoreForRank(rank),tier:tierForRank(rank),
      basis:note??HISTORICAL_ATTRIBUTE_BASIS[i],source:note?custom.source:null};
  });
  list.targetX=target;
  return list;
}
// Luck has to fit the whole life: above 50 nobody dies before 3, above 90 everyone passes 10, above 99 everyone passes 20.
const luckCap=life=>life===null||life===undefined?Infinity:life<36?50:life<120?90:life<240?99:Infinity;
const cappedLuck=(id,pct,cap)=>pct<=cap?pct:cap-randomFor(id,0x1ac7)()*cap*.3;
function attributesFor(identity,age,year,career,tags,aptitude){
  if(identity.historical)return historicalAttributes(identity,age);
  const {ranks,fitness,thinking}=aptitude;
  // Base the physique bonuses on the person's birth era, independent of the drawn age.
  const index=BigInt(identity.id-1),bodyTags=[];
  for(const i of PHYSICAL_ABILITY_INDICES){
    const {minAge,since,until}=ABILITIES[i];
    if(minAge&&(identity.birth<since||identity.birth>=until))continue;
    const rank=rankAt(ABILITIES[i],index);
    if(rank<=RARITIES[1].threshold)bodyTags.push({i,tier:tierForRank(rank)});
  }
  const baseBodyPct=Math.max(fitness,traitFloor(bodyTags,PHYSICAL_TRAITS,PHYSICAL_SKILLS,true,ranks[0]));
  const bodyPct=Math.max(fitness,traitFloor(tags,PHYSICAL_TRAITS,PHYSICAL_SKILLS,true,ranks[0]));
  const mindPct=Math.max(thinking,traitFloor(tags,COGNITIVE_TRAITS,COGNITIVE_SKILLS,false,ranks[1]));
  const ageYears=age/12;
  const relativeLife=identity.life/12-BIRTH_PERIODS[identity.birthPeriod].epoch[7];
  const cap=luckCap(identity.life);
  const luckPct=cappedLuck(identity.id,clamp(percentileOfRank(ranks[5])+clamp(relativeLife*.17,-9,9),0,98.8),cap);
  const looksPct=clamp(percentileOfRank(ranks[4])+(bodyPct-50)*.075-clamp((ageYears-66)*.19,0,7),0,98.8);
  const happyBase=percentileOfRank(ranks[2]);
  const happyPct=clamp(happyBase+(bodyPct-50)*.13+(luckPct-50)*.10,0,98.8);
  const fame=ordinaryFameRank(ranks[3],year,age,fameExposure(year,age,career,ranks[3],looksPct));
  // A percentile clamped to zero would put everyone on the very last rank; spread them over the bottom 1% instead.
  const spread=(rank,axis)=>rank<TOTAL?rank:TOTAL-Math.floor(randomFor(identity.id,0x5b10+axis)()*(RARITIES[1].threshold-1));
  const preserveRare=(axis,pct)=>ranks[axis]<=RARITIES[1].threshold?ranks[axis]:rankForPercentile(pct);
  const linked=[
    Math.min(ranks[0]<=RARITIES[1].threshold?ranks[0]:TOTAL,rankForPercentile(baseBodyPct)),
    Math.min(ranks[1]<=RARITIES[1].threshold?ranks[1]:TOTAL,rankForPercentile(mindPct)),
    preserveRare(2,happyPct),fame,preserveRare(4,looksPct),cap<=99?rankForPercentile(luckPct):preserveRare(5,luckPct),
  ].map(spread);
  return ATTRIBUTES.map(({name},i)=>{
    const rank=linked[i];
    return {name,rank,score:scoreForRank(rank),tier:tierForRank(rank)};
  });
}
function trainingAdjustment(ability,aptitude){
  const score=PHYSICAL_SKILLS.has(ability.name)?aptitude.fitness:
    COGNITIVE_SKILLS.has(ability.name)?aptitude.thinking:50;
  return Math.round((50-score)*.46);
}
// Breakpoints are estimated from the same simulated population used to generate cards.
const ATTRIBUTE_QUANTILES=[[-24.1196,-11.836,-9.6844,-8.3184,-7.1442,-6.1858,-5.3324,-4.546,-3.7892,-3.0893,-2.4434,-1.8649,-1.2296,-0.6328,-0.0498,0.5201,1.0287,1.5471,2.0248,2.5455,3.0472,3.5272,4.0236,4.4805,4.9745,5.4213,5.9237,6.386,6.8508,7.2825,7.7116,8.1553,8.5944,9.0341,9.431,9.8714,10.3005,10.7152,11.1225,11.5227,11.9253,12.3364,12.7455,13.1557,13.5771,13.9701,14.3853,14.8156,15.2211,15.6382,16.0356,16.4569,16.8663,17.287,17.6871,18.0947,18.5406,18.9347,19.3234,19.7252,20.1156,20.5201,20.9361,21.3349,21.7303,22.1242,22.4991,22.9125,23.3163,23.7127,24.122,24.4868,24.8768,25.285,25.6744,26.0609,26.436,26.8073,27.178,27.5602,27.9381,28.3183,28.7263,29.107,29.4734,29.846,30.2708,30.6438,31.0399,31.4238,31.8302,32.2213,32.6095,33.0035,33.3796,33.7545,34.1506,34.5399,34.9141,35.304,35.726,36.1199,36.5091,36.897,37.2848,37.6532,38.0327,38.4194,38.8214,39.2125,39.6085,40.0215,40.4345,40.8096,41.2484,41.6485,42.042,42.4264,42.8203,43.2165,43.6319,44.0166,44.3904,44.787,45.1909,45.5861,45.9871,46.3627,46.7377,47.129,47.5068,47.8909,48.2809,48.6832,49.0489,49.43,49.8327,50.2038,50.5993,50.9818,51.3812,51.7863,52.1734,52.5642,52.9562,53.3603,53.7516,54.1388,54.5365,54.9304,55.2957,55.728,56.1225,56.5168,56.9014,57.2898,57.6925,58.0943,58.4907,58.8879,59.2576,59.6279,60.0111,60.4024,60.7959,61.1799,61.5707,61.9702,62.3423,62.736,63.1404,63.5252,63.9797,64.3742,64.7734,65.1609,65.54,65.9439,66.3603,66.7413,67.1283,67.5379,67.9152,68.3014,68.6947,69.0777,69.4815,69.8921,70.2973,70.6922,71.1065,71.4796,71.887,72.271,72.6772,73.0949,73.4589,73.8512,74.2385,74.6268,75.0094,75.4038,75.8139,76.2037,76.5978,76.9912,77.3898,77.7982,78.174,78.5725,78.9472,79.3205,79.7149,80.0917,80.4794,80.8936,81.2902,81.6662,82.0546,82.4654,82.8196,83.2138,83.6147,84.023,84.4171,84.8273,85.2338,85.6392,86.0741,86.471,86.9282,87.3515,87.7889,88.2521,88.6933,89.1409,89.6206,90.1028,90.5662,91.0914,91.6235,92.1905,92.7922,93.4214,94.0791,94.7677,95.551,96.3477,97.29,98.3578,99.4917,100.9697,102.6349,104.7048,107.2153,111.2304,130.4475],[-22.733,-7.9134,-5.4596,-3.8446,-2.6131,-1.6075,-0.736,0.0839,0.7843,1.472,2.1516,2.7806,3.3552,3.9085,4.4516,4.9927,5.4858,5.9276,6.4177,6.8626,7.3426,7.7683,8.2037,8.6502,9.1166,9.537,9.9582,10.3729,10.7707,11.1879,11.6069,11.9791,12.3599,12.773,13.1892,13.5698,13.9738,14.3714,14.7645,15.1347,15.5104,15.9048,16.312,16.7209,17.1075,17.5126,17.9098,18.3174,18.6919,19.1051,19.4998,19.9233,20.3391,20.7287,21.1054,21.5248,21.918,22.3133,22.702,23.0762,23.4588,23.8554,24.2387,24.6404,25.013,25.4156,25.7927,26.1883,26.5772,26.9729,27.3452,27.7346,28.1177,28.503,28.8753,29.2539,29.6194,30.0076,30.4001,30.771,31.1736,31.5548,31.9576,32.3395,32.7079,33.1325,33.4907,33.8984,34.286,34.6938,35.0702,35.4912,35.8664,36.2494,36.6606,37.0276,37.4165,37.831,38.2183,38.6033,38.9823,39.3947,39.7967,40.2098,40.5919,40.9956,41.3983,41.7699,42.1719,42.5644,42.9178,43.3284,43.7215,44.1116,44.501,44.9238,45.3018,45.6789,46.0745,46.4575,46.8437,47.2339,47.607,47.9972,48.3914,48.7578,49.1152,49.5177,49.8954,50.2928,50.71,51.1077,51.4745,51.8486,52.2485,52.6324,53.0307,53.421,53.8019,54.1893,54.5653,54.9423,55.3429,55.734,56.114,56.5131,56.8915,57.2686,57.6861,58.0741,58.4624,58.8528,59.2492,59.6476,60.0618,60.4466,60.8504,61.2429,61.6469,62.0354,62.4266,62.8407,63.2352,63.6454,64.0507,64.4292,64.819,65.2124,65.613,66.0074,66.3835,66.7898,67.1598,67.5373,67.913,68.3011,68.7026,69.0733,69.463,69.8606,70.2829,70.6587,71.0406,71.4438,71.8464,72.2617,72.6592,73.0541,73.4465,73.8461,74.2564,74.6475,75.0398,75.418,75.8009,76.1913,76.5644,76.9482,77.3543,77.7657,78.1682,78.5485,78.9527,79.3438,79.737,80.1234,80.5207,80.9288,81.3103,81.7047,82.0751,82.4935,82.8676,83.2811,83.6604,84.0435,84.4304,84.7946,85.1812,85.5738,85.9637,86.3508,86.7748,87.1894,87.6056,88.0191,88.4219,88.8276,89.2515,89.6652,90.0852,90.4857,90.9461,91.3756,91.7968,92.2646,92.6927,93.1646,93.6532,94.1164,94.6109,95.1355,95.6465,96.1795,96.7325,97.3104,97.9415,98.5537,99.2267,99.9568,100.8095,101.7522,102.7832,104.0007,105.6417,107.9917,119.7391],[-14.9164,-9.2888,-8.2983,-7.2997,-6.4992,-5.7507,-5.0473,-4.4607,-3.9388,-3.4291,-2.911,-2.3928,-1.8515,-1.3668,-0.8967,-0.4154,0.0807,0.5564,1.0239,1.4676,1.8944,2.3051,2.7259,3.141,3.5313,3.9285,4.3063,4.707,5.0778,5.4687,5.8678,6.2678,6.6216,6.9619,7.3204,7.6644,8.0128,8.4021,8.7272,9.1064,9.4525,9.7877,10.1506,10.5085,10.8407,11.1545,11.4826,11.8236,12.1485,12.4706,12.8024,13.1341,13.4554,13.7927,14.1292,14.4564,14.7822,15.114,15.4399,15.7674,16.087,16.426,16.7341,17.0619,17.3826,17.7176,18.0367,18.3513,18.6807,18.983,19.2941,19.6237,19.9456,20.2798,20.5896,20.9069,21.241,21.5616,21.8761,22.1883,22.4972,22.8233,23.1596,23.4999,23.8074,24.1191,24.4472,24.7549,25.0389,25.3698,25.6801,25.9656,26.2592,26.5899,26.8939,27.2282,27.5487,27.8625,28.1449,28.4627,28.7789,29.0809,29.3927,29.688,29.9778,30.2715,30.5865,30.8727,31.174,31.4827,31.7848,32.0978,32.394,32.6986,32.9866,33.2875,33.586,33.8794,34.194,34.4919,34.7968,35.0838,35.3807,35.6862,35.9664,36.2722,36.5639,36.8465,37.1557,37.4881,37.7825,38.0561,38.3505,38.6209,38.9027,39.1785,39.4595,39.7536,40.0516,40.3542,40.6362,40.9432,41.2222,41.4867,41.7736,42.0561,42.3337,42.6291,42.9095,43.1894,43.4821,43.7519,44.0254,44.2943,44.5806,44.8555,45.14,45.4147,45.6896,45.9739,46.2562,46.5257,46.8197,47.1192,47.3893,47.6794,47.9832,48.2625,48.5469,48.8453,49.1305,49.4013,49.7007,49.9824,50.2723,50.5633,50.8399,51.1091,51.3884,51.6711,51.9698,52.2662,52.5379,52.8284,53.1027,53.3916,53.6806,53.9717,54.2719,54.5629,54.8585,55.1377,55.4252,55.7305,56.0093,56.2815,56.5546,56.8381,57.1322,57.4278,57.7473,58.0482,58.3499,58.6435,58.9294,59.2141,59.5161,59.7956,60.1,60.3957,60.6803,60.9804,61.2753,61.5932,61.8775,62.211,62.6012,62.9602,63.3449,63.7436,64.1538,64.5459,64.9863,65.4243,65.8507,66.34,66.8145,67.3549,67.9047,68.5035,69.1074,69.6953,70.3101,70.9539,71.5934,72.2908,73.0384,73.8161,74.6637,75.5302,76.4102,77.4064,78.4938,79.7356,81.1353,82.7732,84.5073,86.4186,88.4014,90.601,93.3611,96.0144,99.1163,102.6215,107.0727,114.4006,144.9653]];
function attributePercentile(axis,score){
  const quantiles=ATTRIBUTE_QUANTILES[axis];
  if(!quantiles.length)return clamp(score,0,98.9);
  let low=0,high=quantiles.length-1;
  if(score<=quantiles[low])return 0;
  if(score>=quantiles[high])return 100;
  while(high-low>1){
    const middle=(low+high)>>1;
    if(quantiles[middle]<=score)low=middle;
    else high=middle;
  }
  const start=quantiles[low],end=quantiles[high];
  return 100*(low+(score-start)/Math.max(.000001,end-start))/(quantiles.length-1);
}

const WISH_GROUPS=new Map();
const WISH_CATALOG=new Map();
function catalogWish(text,kind){
  let item=WISH_CATALOG.get(text);
  if(!item){
    const goal=text.replace(/^(?:希望自己能|但愿能|希望能|盼着|只想|就想|愿能|希望|想)/,'');
    item={text,kind,goal,id:WISH_CATALOG.size+1};
    WISH_CATALOG.set(text,item);
  }
  return item;
}
const WISH_CALLS=[];
function wishLines(group,kind,pattern,...options){
  WISH_CALLS.push([pattern,options]);
  let entries=[pattern];
  for(const choices of options){
    entries=entries.flatMap(line=>tokens(choices).map(choice=>line.replace('{}',choice)));
  }
  let pool=WISH_GROUPS.get(group);
  if(!pool){pool=[];WISH_GROUPS.set(group,pool);}
  for(const text of new Set(entries)){
    const item=catalogWish(text,kind);
    if(!pool.includes(item))pool.push(item);
  }
}
const illness='咳嗽/发烧/腿疼/头疼/腹痛/胸闷/牙疼/伤口发炎/夜里喘不上气的毛病/头晕/背痛/手腕疼/耳朵嗡嗡响的毛病/眼睛干疼/吃不下东西的毛病/动不动就累的毛病';
const recovery='走到门口晒会儿太阳/睡一个安稳觉/不扶墙也能站起来/像以前那样散步/一口气走完门前那条路/吃得下一顿完整的饭/不用家人整夜守着/自己洗衣吃饭/和家里人出趟门/做一会儿手上的活/把落下的事情一点点补上/去看看惦记的人/有力气帮家里做点事/再出去吹一会儿风/笑的时候不觉得疼/起床后有力气打理自己';
wishLines('health','heal','希望身上的{}早点过去，能{}',illness,recovery);
wishLines('health','heal','希望{}别再耽误我{}',illness,'一觉睡到天亮/出门见家人/好好吃饭/慢慢走远一点/做完手里的活/给家人帮忙/想事情/说话');
wishLines('health','heal','但愿哪天醒来，{}已经轻一些，我就能{}',illness,'出门活动一会儿/和人好好说话/把吃不完的饭吃完/少麻烦家里人/再试着做一点事/去门外坐坐');
wishLines('care','care','希望{}的时候，{}也够看一次病','突然发病/伤口没好/夜里烧得厉害/病了好几天/旧病又犯/疼得站不稳/总是咳嗽/身体实在撑不住/卧床起不来/眼睛越来越看不清','手头留下的钱/这几天挣到的钱/家里攒下的钱/平时省下的那点钱/攒了很久的积蓄/亲友凑出来的钱/我自己想办法挣的钱/还没花完的工钱');
wishLines('care','care','想给{}找个能放心的医生，{}','自己/母亲/父亲/孩子/家里老人/爱人/一直照顾我的人/身体不好的亲人','最好走得过去/付得起诊费就好/想把病根一次问清楚/希望开得起药/最好这次能治好/不用来回折腾家里人/能早一点看上就好/想去一趟就知道该怎么办');
wishLines('healChild','heal','希望{}赶紧好，好让我{}','咳嗽/发烧/肚子疼/腿疼/牙疼/耳朵疼/头晕/手上的伤/胸口闷/喉咙疼','能跑着出门/可以好好睡觉/再和朋友玩/能吃完一整碗饭/跟家人出去走走/不用一直躺着/不用天天吃苦东西/能坐到门口晒太阳/自己走到喜欢的地方/还能做手上的小东西/可以笑大声一点/能在外面待久一点');
const family='母亲/父亲/父母/爱人/家里老人/几个孩子/一路陪我的人/最小的孩子/从小照顾我的人/在外的亲人';
const together='吃许多顿家常饭/再一起走走旧路/一起看很多次日落/把家里那件事做完/在想见的时候就见得到/不慌不忙地说几句话/记得从前讲过的话/过完几个安安稳稳的年头/有机会结伴去看想看的地方/把各自的烦心事慢慢讲完/再过一些寻常日子/一起坐着等天亮/等到一家人都聚齐/在同一个屋檐下醒来/听彼此讲年轻时的事/看着下一代慢慢长大';
wishLines('cherish','stayTogether','想和{}再{}',family,together);
wishLines('cherish','familyLives','希望{}一直平安，至少能{}',family,together);
wishLines('cherish','familyLives','愿{}都活得比我久，还能{}','父母/我养大的孩子/一直帮衬我的人/从小一起长大的人/家里的后辈/爱人/走远了的亲人/家里的姐妹/家里的兄弟',together);
wishLines('cherish','longLife','希望自己能多活许多年，亲眼等到{}','孩子们能照顾好自己/家里人重新团聚/在外的人都回到家/最小的孩子成家/亲人熬过眼前的难关/我们有一处安稳的家/从前的荒地重新有收成/老朋友回来见我/家里的小孩长大/失散的人被找回来/我亲手留下的东西被人用上/晚辈能过得比我轻松/有人把我的手艺接过去/手里没做完的事有结果/我们还可以一起过个好年/孩子不用再担心温饱/最要紧的人回到身边/我惦记的事都了结');
wishLines('cherish','longLife','希望能一直活下去，{}也一直{}','爱人/家里人/我牵挂的人/我的孩子/父母/那些陪我长大的人','健健康康/和我在一起/有时间来看看我/能吃得下睡得着/过得顺心/住得离我近一点/还愿意听我说话/有事愿意告诉我');
wishLines('childCherish','familyLives','希望{}永远在我身边，还能陪我{}','妈妈/爸爸/爷爷奶奶/家里人/我的好朋友/家里最疼我的人','玩一会儿/走到河边看看/听很久的故事/看星星/吃家里做的饭/认那些我还不会认的东西/过生日/看我长大/在路上说说话/坐在门口看天/在外面再待一会儿/做一个小玩意');
const foods='热饭/粥/烤熟的食物/能填饱肚子的东西/一顿扎实的饭/能带走的干粮/可以留到明天的食物/家里人做的饭/干净的水和热乎的吃食/不用分成小口的食物';
const days='天气变冷之前/太阳下山之前/饿得没力气之前/家人都回到住处的时候/开始下一天的活以前/走下一段路之前/晚上睡觉以前/明天醒来以前/天刚亮的时候/大家还聚在一起的时候';
wishLines('food','food','希望{}，家里每个人都能吃上{}',days,foods);
wishLines('food','food','想留一点{}，好让{}也能吃饱','食物/能保存的东西/干粮/家里剩下的粮/今天多出来的吃食/自己舍不得吃的那份','家里老人/小孩子/生病的人/一起干活的人/走远了才回来的人/照顾我的人/赶了一天路的人/忙得顾不上吃饭的人/最小的孩子/睡醒以后才吃东西的人');
wishLines('forage','shelter','希望在{}之前，能找到{}','天气越来越冷/雨下大/河水涨高/天彻底黑了/队伍继续往前走/大风刮起来/家里人没力气走/手里的食物吃完/积雪盖住地面/下一次出发','挡风的地方/干燥的落脚处/一处能生火的地方/能休息一晚的住处/离干净水源近的营地/可以和家人待在一起的地方/不会积水的一块地/有遮蔽的山坡/熟悉的归路/一起走失的人/还能采到食物的地方/有树荫可以休息的地方');
wishLines('forage','seeFuture','想去看看{}，回来以后把见到的东西讲给{}听','水流的源头/那座高山的另一边/队伍很少去的山谷/天边那片树林/候鸟离开的方向/看得见却从没走到的地方/脚印消失的地方/水位退下去后的河湾/从前落脚的那块地/前人说过的石壁','孩子/母亲/父亲/家里人/和我一起长大的人/同伴/后辈/一直守在住处的人/在路上相互照应的人/留在营地的人');
const fieldWork='播种/收割/修好水渠/整理粮仓/把种子留过冬/给地里除草/把地里干了的地方浇透/照顾好家里的牲口/把干粮装好/把来年的土地分配好/在田边留下种子/在旧地里重新种出东西';
wishLines('farm','food','希望{}赶得上，到了{}家里还有粮','雨季/需要的那场雨/轮到我们用水的时候/暖起来的时候/种子发芽的日子/从外面换粮的人/收成最要紧的日子/家里人回来帮忙的时候/好天气/地里退水的时候','冬天/下一次播种前/最难熬的一个月/来年开春/一家人团圆那天/孩子最能吃的时候/搬回旧住处的那天/大家最忙的时候');
wishLines('farm','food','想在{}之前做完{}，今年能多留一份吃的','天变冷/雨停/地里的水退完/太阳落山/家里老人累倒/换粮的人走远/一家人决定搬走/孩子都回到家/借来的东西得还/来年开春',fieldWork);
const earning='把欠下的钱还上/修好一家人的住处/让孩子学门手艺/帮家里人把病看好/让父母过得轻松一点/把生活里的旧东西换一换/攒一点真正能留住的积蓄/从欠账的日子里缓过来/给自己留几天休息时间/买下做活需要的东西/把远方的亲人接过来/给家人买一顿好饭/以后能选自己想做的活/家里遇上急事时有钱应付/让家人不再为小钱争吵/去一趟很想去的地方';
const income='多接几份活/把这几天的活做仔细/换个更有盼头的营生/把做出来的东西卖出去/省下平日零碎的开销/趁自己还有力气多干些活/学会一门能养活自己的手艺/去更容易找到活的地方/把能做的事情一样样做完/等来一个靠谱的买家/用积蓄把活做得更好一点/攒下一笔大钱/把这些年学会的本事用上/做点能留下收入的事';
wishLines('money','money','想{}，这样就能{}',income,earning);
wishLines('money','money','希望手头宽裕一点。要真攒到了钱，第一件事是{}','把欠账结清/给家里人买吃的/补好房顶/把家里最破的一件东西换掉/让亲人去看病/买齐做活用的东西/让孩子安心学点东西/去见一个惦记很久的人/攒起来等急用/请家里人吃顿饭/换个暖和一点的住处/把手上的活做成一门营生');
wishLines('work','skill','想把{}练得更熟，做到{}','修东西/把东西做齐整/认路/记账/安排一天的活/手上最难的一步/照看家人/保存吃的/讲清楚一件事/家里一直传下来的手艺/自己靠来吃饭的那门本事/分辨好坏/和别人一起做活/把剩下的材料利用起来/把容易出错的一道工序做好','别人来问时说得明白/手上做起来省一点力气/赶时间也能做好/少一点白费工夫/自己能把整件事做完/也能教会小孩子/下次遇到麻烦时有个办法/能给家里帮更多的忙/不把事情留给后来的人/遇上急事也不慌/自己做出来能放心用/在换个地方生活时也能用得上');
wishLines('strength','strength','想靠自己的力气{}，以后{}','把家里的重活做完/走完那条远路/把担子挑回家/从水里把东西捞上来/扛起从前拿不动的东西/完成一天完整的活/帮同伴把东西搬到地方/把一整件事撑过去/攒够路上用的吃食/把需要帮忙的人扶起来','就能少麻烦别人/也能带家里人一起去/就有底气去更远的地方/能自己养活自己/能去帮一个需要我的人/遇到难事时不用先退一步/不再总让家里人替我担心/还能有精力多做一点事/可以参加以前只能看着的活动');
const places='小时候住过的地方/家人离开的那个路口/以前一起干活的地方/第一次离家时走过的路/家里老人常提起的地方/很多年没回去的老家/以前能碰到老朋友的地方/从前一家人吃饭的地方/我最熟悉的那段路/那些人曾经聚在一起的地方/离开时说过还会回去的地方/离家最近的河湾/自己第一次能走到的远处';
const reunions='再见一见还在那里的人/坐下来看看周围变成什么样了/把没说完的话说完/问清从前一直没问的事/找找自己还认得的东西/把曾经借过的东西还回去/把孩子也带过去看看/给很久不见的人带点吃的/和留下来的人聊聊天/听听当年留下的人的消息/再走一遍从前的路/把这几年发生的事讲给熟人听';
wishLines('memory','returnHome','想回{}，{}',places,reunions);
wishLines('memory','returnHome','希望还有机会回一趟{}，这次能{}',places,reunions);
wishLines('travel','seeFuture','想去{}，{}','河的另一头/远处的山脚/从来没走过的路/亲人搬去的地方/能看到开阔天空的地方/家附近最高的地方/旧路尽头的地方/走出去才能看见的田野/以前只听说过的聚落/从来没靠近过的树林','最好能带上一个认识的人/希望走累了还能继续往前/想亲眼看看那里的人怎么过日子/回来以后能讲点新鲜的事/有机会就在那里住几天/想弄清那边是不是真的和这里不一样/想带上家里从没出过远门的人/到那儿先坐一会儿再说/想找到点可以带回家的东西/我想自己选什么时候回来');
const learning='认字/算账/写清楚想说的话/把别人的话记牢/把学到的东西讲明白/做一件以前不会做的事/读懂手头的书/记下自己的经历/说一门外地话/看懂那些看不懂的记号/把漏掉的功课赶上/把一件难事拆开慢慢弄清楚/把见过的地方画出来/学会问清楚不明白的事/把教我的人说过的话记住';
wishLines('learn','learn','想学会{}，以后就能{}',learning,'独自把事情办好/教给想学的人/去陌生的地方少一些害怕/帮家里把事情弄清楚/给后来的人留下些什么/换一个能学更多本事的营生/听懂外地来的人在说什么/不再每回都请别人代劳/做成一直没做成的事/跟懂行的人请教难题/让一个家人少操一点心/明白从前总想不通的事/用在自己以后要做的事情上/告诉别人我是怎么学会的');
wishLines('learn','recognition','希望有人看见我在{}上的本事，至少让我{}','手艺/算账/把人带到地方/做出有用的东西/把复杂的话讲清楚/教别人做事/处理眼前的难题/记住各种细节/照顾人/分辨东西的好坏/领着人干活/把手头的小活做完整','试着做一次最难的那一步/带一次真正要紧的活/用这门本事养活自己/帮上我想帮的人/把自己做过的事说给别人听/留下自己的名字/得一次和别人同样的机会/让家里人知道我在忙什么/用它做好一件值得记住的事');
wishLines('quiet','quiet','想在{}以后，过上{}的日子','手上的事都做完/忙完眼前这一阵/家里人能自立/搬回熟悉的地方/在外的家人都回来/那件大家都在争的事过去/身体能休息一阵/家里欠的东西都还清/把本事教给下一个人/不用再每天赶着出门/处理掉一堆没做完的事/有了自己的小住处','没人盯着我的/不需要被人认识的/能早早回家的/能睡个安稳觉的/每天都有一点自己的时间的/跟熟人散散步的/关起门就能好好吃饭的/醒来先发一会儿呆的/不用经常离家的/偶尔有人上门说话的/只操心一家人的/不必争强好胜的');
wishLines('child','growUp','想快点长大，好{}，也能{}','自己决定去哪里/和大人一样把东西带回家/一个人走一段熟悉的路/有力气照顾家里人/看懂大人的事/自己挑一天做什么/把喜欢的东西做出来/知道那些地方在哪儿/和认识的人一起出远门/学会家里大人会做的事/听懂大人经常说的话/不用什么事都请大人帮忙','把学会的事情教给朋友/看看家外面的地方/帮上一点忙/给家里人做个东西/少让大人担心/说清楚我想要什么/和家里人换着做活/照顾年纪更小的孩子/把今天没做完的事做完/跑到平时去不了的地方');
wishLines('child','play','想和{}一起{}，最好不用马上回家','好朋友/家里年纪差不多的人/那个总在门外等我的人/邻居家的孩子/愿意听我说话的朋友/家里大一点的孩子/很久没一起出去的人/前两天新认识的孩子','找一些没见过的小东西/在屋外玩到累/比一比谁走得更远/试着做个能玩的东西/看一会儿天上的云/看看水边有什么/把我知道的路走一遍/爬到能望远的地方/听完一个长故事/把昨天的游戏接着玩/想个新玩法/学会一件有意思的小事');
wishLines('modern','skill','想把{}学明白，再试着{}','用工具把东西修好/把照片拍清楚/写一封合适的信/把账算得清清楚楚/自己做点小发明/把计划画在纸上/说另一门语言/弄懂一台常用的机器/记住来回的路线/把自己会的手艺教给别人/把一天的时间用得好一点/把一次谈话讲明白/把零散的东西整理成册/把该考的那门试准备好','做一件能真的用上的东西/给孩子当一次帮手/去试试一直想做的工作/把成果送给一直帮我的人/在家里腾出一点时间/带家人去看点不同的东西/帮朋友把麻烦解开/让家里人用得方便些/换个地方也能继续学/给自己找一个能长久做下去的活/做点曾经觉得太难的事/把原来没做好的东西重做一遍/给家人留下一份记录/照顾自己的生活');
wishLines('modern','seeFuture','想亲眼看到{}，那时候我想{}','孩子拿到第一份工钱/全家拍成一张合照/在外的人回到同一张饭桌/最早的那位朋友来做客/家里的小孩能自己做主/攒的钱终于够用/终于住进一直想要的家/自己做的小东西被人用上/从前见过的路变得好走/孩子能上自己想去的学校/家里的债全部还掉/家人不用挤在一处住','请家里人吃顿好饭/把这事告诉老朋友/好好休息一天/给自己放个假/把这些年的事记录下来/回老家看看/把曾经想说的话说出来/带上家里人去一次远一点的地方/告诉孩子我也等了很久/把这一天过得普通一点/留一件能记住它的东西');
wishLines('elder','seeFuture','趁还有力气，想{}，再{}','把旧住处认一遍/见见多年没见的朋友/回一趟小时候的地方/把手上没收尾的东西做好/给家人说说从前的事/告诉孩子东西都放在哪里/给爱人认真做一次饭/教会一个愿意接过这门手艺的人/把家里的事理清楚/独自走完一段熟悉的路/把没说过的事讲出来/试着做一件年轻时想做的事','和家里人吃顿平常的饭/坐一会儿晒太阳/告诉亲人不用替我担心/把该留的东西交给后辈/去一个惦记很久的地方/把以前讲到一半的故事讲完/看看还记得我的是谁/回到自己习惯的住处/在熟人身边坐一坐/等家里最小的孩子再大一点/睡个安稳觉');
const COMMON_WISHES_BY_GROUP={
  food:['希望能吃饱饭','希望家里人都能吃饱饭','希望明天也有饭吃','想好好吃一顿热饭'],
  money:['希望能赚大钱','想攒够钱，让家里人过得好一点','希望手头别再缺钱','想还清欠的钱'],
  health:['希望自己的病能早点好','希望生病时看得起病','希望身体能好起来','希望下次生病也买得起药'],
  cherish:['想一直和爱人在一起','希望父母长命百岁','希望孩子别死在我前面','希望自己能长生不老','希望家人一直平安'],
  child:['想再玩一会儿才回家','想快点长大','希望明天还能和朋友一起玩'],
};
const COMMON_WISH_KINDS={food:['food'],money:['money'],health:['heal','care','heal','care'],cherish:['stayTogether','familyLives','familyLives','longLife','familyLives'],child:['play','growUp','play']};
const DIRECT_WISHES={
  heal:'希望身体早点好/希望头别再疼/想睡一晚不咳嗽/希望伤口早点长好/想好好睡一觉',
  care:'希望看得起病/希望能买得起药/想找个大夫看病/希望家里人看得起病',
  stayTogether:'想和家里人一直在一起/想和家人多见几面/想和家里人吃顿饭/想天天都能见到家人',
  familyLives:'希望父母一直平安/希望家里人都好好的/希望家里人少生病/希望家人都长寿',
  longLife:'希望自己能多活几年/还想多看几年家里人/希望自己活得久一点/还想多过几个年头',
  food:'想吃饱饭/想吃一顿热饭/希望家里别挨饿/希望天天有饭吃/想给家里人留点吃的',
  shelter:'想找个避雨的地方/想有个能睡觉的地方/想住得暖和一点/希望屋里别漏雨/想找个挡风的地方',
  seeFuture:'想去看看山的那一边/想再看看日出/想去河边走一趟/想看看从没去过的地方/想见见许久没见的人',
  money:'想多挣点钱/想还清家里的欠账/希望能攒下一点钱/想花钱买些好吃的',
  skill:'想把手里的活做熟/想学会做一件东西/想学会修东西/想学一门好用的手艺',
  strength:'想跑得快一点/想身上更有力气/想走远些也不累/想搬得动家里的重东西',
  returnHome:'想早点回家/想回去看看老家/想回去见见家里人/想再走一遍回家的路',
  learn:'想把眼前这件事弄懂/想记住今天学的东西/想学会写自己的名字/想有人教我一件新事',
  recognition:'希望有人夸我做得好/想让家里人为我高兴/希望别人记得我的名字/想让人看看我做的东西',
  quiet:'想清静一会儿/想过几天安稳日子/希望家里能安静些/想歇一歇',
  growUp:'想快点长高/希望自己早点长大/想长到和家里人一样高/想快些长成大人',
  play:'想和朋友再玩一会儿/想明天还出去玩/想在外面多待一会儿/想再听一个故事',
};
for(const [kind,choices] of Object.entries(DIRECT_WISHES))wishLines('direct-'+kind,kind,'{}',choices);

const COMMON_WISH_ITEMS=Object.fromEntries(Object.entries(COMMON_WISHES_BY_GROUP).map(([group,values])=>[
  group,values.map((text,index)=>({...catalogWish(text,COMMON_WISH_KINDS[group][index]??COMMON_WISH_KINDS[group][0]),common:true})),
]));
const WISH_VARIANT_GOALS={
  heal:'退烧/少咳几声/睡一整晚/不再头疼/让伤口长好/吃得下饭/不再胸闷/自己走出门/缓过这场病/歇到不难受/早一点痊愈/少疼一会儿/睡醒有力气/早点好起来/不再肚子疼/吃饭不用忍疼/自己下床/少受些病痛',
  care:'买得起药/早些看上病/攒够看病钱/请到一位大夫/买齐要吃的药/带家人去看病/让大夫看看伤口/把诊费攒齐/找到能看病的人/弄明白哪里疼/请人来看一眼/让大夫看看发烧/让大夫检查腿伤/求到能止疼的药/请人帮忙包扎/多攒一次药钱/问到治病的办法/少为药钱发愁',
  stayTogether:'跟家人一起吃饭/陪亲人晒太阳/和家人多说会儿话/常跟家人见面/和爱人多待一会儿/和亲人走同一条路/和亲人住得近一些/跟家人一起看日落/陪家人吃顿晚饭/每天都见到家人/多陪家里老人/和爱人坐一会儿/和家人再走一段路/跟家人听一场雨/和亲人多聚几回/和家里人过冬/陪着家人醒来/留在家人身边',
  familyLives:'看见父母健健康康/让家里人少生病/等到母亲身体好转/看着家里人平安/让父亲少受点苦/听到亲人平安的消息/看见家人精神好些/知道亲人每天都好/等到家人身体好起来/见到父母长寿/看见亲人一直好好的/等到祖辈身体好些/让家人出门都平安/知道在外的亲人无事/看家里老人多活几年/让亲人睡得安稳些/看家里人少病几回/知道家里一切都好',
  longLife:'多活几个年头/多看几次花开/多过几个春天/再活一个冬天/多在世上待几年/活到下次家里团聚/长久陪着家里人/再看几年日出/再看看以后会怎样/活得久一点/在世上多留一阵子/再过一次生日/活到来年暖和/再过几轮寒暑/看到晚辈变老/多陪家人几年/再熬过几场寒冬/多活些日子',
  food:'天天有热饭吃/吃到一口热汤/给家里留点吃的/吃一顿饱饭/晚上少挨些饿/留下明天的干粮/让家人吃饱一点/分到一碗吃的/早上有东西吃/吃饱再去干活/多留一点吃食/吃一口刚做好的饭/少有几天饿肚子/给亲人留半碗饭/找到能果腹的东西/让家里都有饭吃/留下一顿饭的粮/喝到一碗热粥',
  shelter:'找个地方挡风/找到干燥的住处/把漏雨处补上/住在不积水的地方/找到暖和的落脚处/找个地方躲雨/有个挡雪的屋顶/睡在背风的角落/找到安稳的住处/住到能生火的地方/晚上有个避寒的地方/找到不淋雨的住处/住得离水近一些/有一处能歇脚的地方/搭起一间不漏雨的屋/给家里找个新住处/今晚有地方睡觉/在暖和的屋里过夜',
  seeFuture:'再看一场日落/去山脚走一趟/看看山的那头/再看看河水涨起/见见久未见的人/到河对岸看看/看一回满天星/走到林子尽头/去水边坐坐/去看一次下雪/看看没见过的地方/看看河流到哪里/走到远处的山口/在天亮前看星星/看看远处的灯火/去看看第一次见的海/跟着候鸟走一段/去看春天的花',
  money:'攒下几枚钱/还上一笔欠账/多挣些钱/少为钱发愁/存下一点余钱/挣够一顿饭的钱/给家里添些钱/攒够修屋的钱/挣到买衣服的钱/卖掉手里的货/挣够看病的钱/手上能留些钱/把借来的钱还清/攒点回家的钱/挣些买粮的钱/凑够买工具的钱/攒些钱留着急用/多挣一份工钱',
  skill:'学会修小东西/把手里的活做熟/把针线活做好/学会照顾家人/做出结实的物件/学会把东西收好/做一件像样的东西/把这门手艺练好/把做坏的地方修好/学会补破衣服/把天天做的活做好/把手上的东西做完/把活做得整齐些/学会做几样饭菜/做出能用很久的东西/少在干活时出错/记住做活的窍门/学到一门手艺',
  strength:'搬动家里的重物/比昨天多走一段/走完坡路也不累/跑起来轻快些/干活时更有力气/爬到坡顶/自己提动水桶/走远一点不歇脚/走到河边不喘气/抬得动手边的东西/走路更稳当些/多跑几步也不累/把东西扛回家/站得久一点/走得比从前远/跑完门前那条路/帮家里搬重物/比从前更有力气',
  returnHome:'回老家看看/再走一次回家的路/见到在家等我的人/回去看看旧住处/回到小时候的地方/早点回到家里/找到回家的路/走到家门口/回家见见家人/回到以前住的地方/回去坐在老家门口/在旧住处睡一晚/回家看看门前的路/走回熟悉的路口/回去看看老屋/回家吃一顿晚饭/回去看看从前的邻居/到家里歇一歇',
  learn:'弄懂眼前的事/记住今天学的事/有人教我写字/学会认自己的名字/学会算一笔小账/把不懂的地方问清/弄明白一条新规矩/看懂眼前的字/学会写几句话/听懂别人讲的话/记住一段新故事/看懂一封信/学会自己记事/知道这件事怎么办/学会读一个新字/把事情想清楚/看懂手里的书/学会写自己的名字',
  recognition:'听人夸我两句/让家里人为我高兴/把做好的东西给人看/让人记住我的名字/让别人看看我做的活/听到一句做得好/让人知道我能做好/让家人夸我一句/让身边的人看得起我/有人来看我做的东西/让别人相信我的本事/让人听我说几句/让自己的作品被人看见/把做的东西送给熟人/有个人记得我/让家人知道我做成了/让同伴认可我/有人愿意听我的故事',
  quiet:'清静一小会儿/安稳地歇几天/少听几句争吵/睡个踏实觉/找个安静处坐坐/安安静静吃顿饭/少受一点打扰/安静坐一会儿/过个安静的晚上/在门口晒晒太阳/安稳地过几天/歇到心里踏实/独自在外面坐坐/在没有吵闹的地方睡觉/让家里安静些/好好过一天/在安静处待一会儿/歇一口气',
  growUp:'长高一点/早点长大/长到够得着门框/长到和家人一样高/长大些帮家里干活/长高到看见窗外/早点穿上大人的衣服/长得比现在高/长到自己能搬东西/明年再高一点/快些长成大人/长高到够得着树枝/长大了自己出门/长到能照顾家里人/再长高一截/长得像哥哥一样高/长高到看见墙外/长到能干大人的活',
  play:'和朋友多玩一会儿/再听一个故事/多在外头待一会儿/明天出去玩/在屋外再跑一圈/和同伴去河边玩/跟朋友看星星/玩到天快黑/捡几块好看的石头/和朋友一起跑/去树下玩一会儿/做一个小玩意/听家里人讲故事/再玩一次刚才的游戏/和朋友躲一场小雨/去找朋友一起玩/和同伴去看小鸟/在门外玩到吃饭',
};
for(const [kind,goals] of Object.entries(WISH_VARIANT_GOALS)){
  wishLines('variant-'+kind,kind,'{}{}','想/盼着/希望能/只想/就想/愿能/但愿能',goals);
}
// Famous people's wishes: everyday, fitting their role and stage of life, never naming a rival.
wishLines('famous-ruler-0','famous','{}','希望长大以后不用再被人管着/想骑一匹最快的马跑到很远的地方/希望父亲能多看我一眼/想知道城墙外面是什么样子');
wishLines('famous-ruler-1','famous','{}','希望身边的人都是真心跟着我的/希望第一次做的大决定不会错/想证明自己配得上这个位置/希望能睡一个不用提防人的觉');
wishLines('famous-ruler-2','famous','{}','希望这几年风调雨顺，粮仓都是满的/希望打下的基业能稳稳传下去/希望国库别再亏空了/希望边境能安静几年/希望这一仗能赢');
wishLines('famous-ruler-3','famous','{}','希望继承的人比我做得好/希望史书上别把我写得太坏/想在闭眼前看到天下太平/希望儿孙们别为了这把椅子反目');
wishLines('famous-general-0','famous','{}','想有一把真正的剑/希望长大后跑得比所有人都快/想学会骑马射箭/希望能像故事里的英雄一样');
wishLines('famous-general-1','famous','{}','希望第一次上阵能活着回来/希望能遇到一个肯重用我的人/想带一支真正属于自己的兵/希望这次的功劳别被别人抢走');
wishLines('famous-general-2','famous','{}','希望这场战争能胜利/希望跟着我的兄弟们都能活着回家/希望粮草能按时送到/希望天气别坏了这次行军');
wishLines('famous-general-3','famous','{}','希望以后不要再打仗了/想回老家种几亩地/希望我带过的兵都有个好结局/想睡一个不被号角吵醒的觉');
wishLines('famous-minister-0','famous','{}','希望先生明天别抽查背书/想把家里的书都读完/希望能考个好名次让家里高兴');
wishLines('famous-minister-1','famous','{}','希望这次考试能中/希望有人能看懂我写的文章/想找到一个值得辅佐的人/希望能留在都城做事');
wishLines('famous-minister-2','famous','{}','希望上面能听进去我的建议/希望这项新法能推行下去/希望把手头这堆事办妥再休息/希望百姓今年的日子好过一点');
wishLines('famous-minister-3','famous','{}','希望能告老还乡，安安静静过几年/希望后来的人别把我的心血推翻/希望我辅佐的人能善终');
wishLines('famous-religious-0','famous','{}','想知道人死了以后会去哪里/希望村里生病的人都能好起来/想知道天上到底有什么');
wishLines('famous-religious-1','famous','{}','希望能找到心里那个问题的答案/希望有人愿意听我说话/希望自己的心能再静一点/想离开家去找真正的道理');
wishLines('famous-religious-2','famous','{}','希望追随我的人不要因为我受苦/希望世上少一些仇恨/希望我说的道理能传得更远/希望今天能多帮几个人');
wishLines('famous-religious-3','famous','{}','希望我走后，大家还能彼此善待/希望这些年说的话没有被误解/想平静地走完最后一段路');
wishLines('famous-scientist-0','famous','{}','想知道星星为什么不会掉下来/希望能有一间自己的小实验室/想把家里的钟拆开看看/希望有人能回答我所有的为什么');
wishLines('famous-scientist-1','famous','{}','希望这次的计算没有出错/希望能找到一个肯带我的老师/希望研究的钱能批下来/希望能进最好的学校');
wishLines('famous-scientist-2','famous','{}','希望这个实验能成功/希望有人能理解我的理论/希望再多给我几年，把这个问题想清楚/希望明天观测是个晴天');
wishLines('famous-scientist-3','famous','{}','希望学生们能接着做下去/希望后人能证明我是对的/想在走之前看到那个问题的答案');
wishLines('famous-philosopher-0','famous','{}','想知道为什么大人总说不出道理/希望有人能回答我所有的问题/想知道世界最开始是什么样子');
wishLines('famous-philosopher-1','famous','{}','希望能想通那个困扰我很久的问题/希望遇到一个能辩论到天亮的人/想把心里的想法都写下来');
wishLines('famous-philosopher-2','famous','{}','希望学生们学会自己思考，而不是只会背/希望我的书能有人读懂/希望能安安静静地想事情，没人打扰');
wishLines('famous-philosopher-3','famous','{}','希望我留下的东西对后人有用/想再和老朋友争论一次/希望死亡没有我想的那么可怕');
wishLines('famous-artist-0','famous','{}','想要一盒颜色更多的颜料/希望大人别再说画画没出息/想把看到的东西都画下来');
wishLines('famous-artist-1','famous','{}','希望能卖出第一件作品/希望有人能看懂我画的东西/想住到一个光线更好的地方/希望房租能晚几天交');
wishLines('famous-artist-2','famous','{}','希望这件作品能按时完成/希望能画出心里那种颜色/希望别再被人催着交活了/希望能有一间宽敞的工作室');
wishLines('famous-artist-3','famous','{}','希望手还能再稳几年/希望我的作品能被好好保存/想再完成最后一件作品');
wishLines('famous-musician-0','famous','{}','想要一件属于自己的乐器/希望练琴的时候没人叫我去干活/想在很多人面前表演一次');
wishLines('famous-musician-1','famous','{}','希望第一次登台不要出错/希望能写出一首大家都会哼的曲子/希望能被一个好剧院看中');
wishLines('famous-musician-2','famous','{}','希望今晚的演出座无虚席/希望耳朵和嗓子能一直这么好/希望这首新作能顺利完成/希望能有一段不用赶场的日子');
wishLines('famous-musician-3','famous','{}','希望还能再登台一次/希望年轻人还愿意听我的音乐/想把没写完的曲子写完');
wishLines('famous-writer-0','famous','{}','想把所有的书都读一遍/希望能写出一个大家都爱听的故事/想有一支好用的笔');
wishLines('famous-writer-1','famous','{}','希望第一本书能出版/希望这次稿子别被退回来/希望能靠写字养活自己');
wishLines('famous-writer-2','famous','{}','希望这本书能顺利写完/希望读者能读懂我真正想说的/希望能找到一个安静的地方写作/希望今天能写满十页');
wishLines('famous-writer-3','famous','{}','希望最后这本书能写完/希望我的书以后还会有人读/想把这一生的经历都写下来');
wishLines('famous-athlete-0','famous','{}','想要一双真正的运动鞋/希望每天都能玩到天黑再回家/希望长大能进最好的队伍/想跑得比所有人都快');
wishLines('famous-athlete-1','famous','{}','希望能被选进国家队/希望这次比赛能拿冠军/希望千万别受伤');
wishLines('famous-athlete-2','famous','{}','希望这次比赛能拿冠军/希望伤能快点好/希望状态再保持几年/希望能打破那个纪录');
wishLines('famous-athlete-3','famous','{}','希望膝盖别再疼了/希望我的纪录能多保持几年/想教孩子们运动');
wishLines('famous-actor-0','famous','{}','想在镜子前演给全家人看/希望长大能上电影/想去城里看一场真正的演出');
wishLines('famous-actor-1','famous','{}','希望能拿到第一个角色/希望这次试镜能通过/希望导演能记住我的名字');
wishLines('famous-actor-2','famous','{}','希望这部电影能大卖/希望能演一个真正有分量的角色/希望能休息一阵子，走在街上没人认出我/希望别人记住的是角色而不是我的花边新闻');
wishLines('famous-actor-3','famous','{}','希望观众还记得我/想再演一次自己真正喜欢的角色/希望能安静地生活，不被打扰');
wishLines('famous-explorer-0','famous','{}','想知道海的那边是什么/希望有一天能离开这个小地方/想要一张世界地图');
wishLines('famous-explorer-1','famous','{}','希望能找到愿意资助我的人/希望这次出发天气晴朗/希望能去一个还没人去过的地方');
wishLines('famous-explorer-2','famous','{}','希望这次能平安回来/希望补给能撑到目的地/希望能找到那条传说中的路/希望同伴们别失去信心');
wishLines('famous-explorer-3','famous','{}','希望还能再出发一次/想把走过的路都画成地图留下/希望家人原谅我常年不在家');
wishLines('famous-business-0','famous','{}','想攒够钱买下橱窗里那样东西/希望家里不用再为钱发愁/想自己做点小买卖');
wishLines('famous-business-1','famous','{}','希望第一笔生意能赚钱/希望能借到起步的钱/希望合伙人靠得住');
wishLines('famous-business-2','famous','{}','希望这笔大买卖能谈成/希望公司能撑过这一年/希望能多点时间陪家人/希望下一季的账面好看一点');
wishLines('famous-business-3','famous','{}','希望留下的产业别被败光/想把钱花在真正有用的地方/希望儿女们不只惦记着我的钱');
wishLines('famous-other-0','famous','{}','想快点长大/希望每天都有好吃的/希望明天是个晴天');
wishLines('famous-other-1','famous','{}','希望能找到自己真正想做的事/希望有人相信我/希望这次能成功');
wishLines('famous-other-2','famous','{}','希望手头的事能顺利完成/希望家人平安/希望能被更多人记住');
wishLines('famous-other-3','famous','{}','希望能活得再久一点/希望这一生没有白过/想回小时候住的地方看看');
wishLines('famous-director-0','famous','{}','想把看过的电影再看一遍/想知道银幕上的人是怎么动起来的/想把脑子里的故事演给大家看');
wishLines('famous-director-1','famous','{}','希望能进片场当上助理/希望有人肯让我拍第一部片子/希望写的剧本能被看中');
wishLines('famous-director-2','famous','{}','希望这部片子能按我想的样子拍完/希望投资方别再改我的剧本/希望明天的天气适合拍外景/希望观众能看懂这部电影');
wishLines('famous-director-3','famous','{}','希望还能再拍一部/希望我的电影以后还有人看/想把脑子里最后那个故事拍出来');
wishLines('famous-painter-youth','famous','{}','想成为一名画家/希望自己的画能入选展览/希望能靠画画养活自己');
// the best-known people each have wishes of their own, one for each stage of life (added after every other wish, so saved wish numbers keep their meaning)
const FAMOUS_OWN_WISHES={"80110003081": ["想做一个风一吹就会转的小风车", "希望瘟疫快点过去，学校能早点重新开门", "希望别人别再说那是他们先想到的", "希望造币厂的账目一笔都不出错"], "87764628863": ["想知道指南针里的针为什么总指着一个方向", "希望能找到一份工作，哪怕只是在办公室里审文件", "希望能在湖上安安静静划一下午船", "希望世上的人别再造那种可怕的武器"], "85150771076": ["希望父亲下次还给我讲那些长长的故事", "希望报纸别再被禁，文章能登出来", "希望这个月的房租和药钱都能凑齐", "希望那本书的后面几卷能写完"], "37041506715": ["想把祭祀的礼器摆得和大人一样整齐", "希望能把管仓库的差事做得一丝不差", "希望有一位国君愿意真的用我的主张", "希望学生们把这些话记下来，传下去"], "56415250727": ["希望能一直跟着叔叔的商队出远门", "希望做买卖时人人都守信用", "希望能找个安静的地方，好好想清楚一些事", "希望族人之间不再互相仇杀"], "41881359021": ["想快点离开这座城，回到自己的国家", "希望能亲手把权力拿回自己手里", "希望能找到让人长生不老的药", ""], "46744181390": ["想帮父亲把这张桌子做完", "希望湖上的渔民今天都能满载而归", "希望人们愿意原谅彼此", ""], "38152896332": ["想知道宫墙外面的人过着怎样的日子", "希望能找到让人不再受苦的办法", "希望今天走过的村子里，有人能听进去", "希望弟子们不必再依赖我"], "83538251081": ["希望军校里的同学别再笑话我的口音", "希望下一次炮兵阵地能由我来布置", "希望这部法典能比我活得更久", ""], "75374688100": ["想看清楚鸟到底是怎么飞起来的", "希望老师能让我画那幅画里的一个天使", "希望这次能把手上的画真正画完", "希望笔记本里的那些想法有人能看懂"], "78128519794": ["想看完城里来的那个戏班子的全部演出", "希望伦敦的剧场别再因为瘟疫关门", "希望新戏明天能演满场", ""], "40194117777": ["想驯服那匹谁都不敢骑的马", "希望能看见世界的尽头", "希望士兵们愿意再跟我往东走一程", ""], "68561929641": ["希望一家人能熬过这个冬天", "希望能找回被抢走的妻子", "希望草原上的部落不再互相争斗", "希望儿子们不要为了位子反目"], "44841251513": ["希望能像姑父马略那样被人记住", "希望海盗快点收到赎金，放我回去", "希望能顺利渡过那条河", "希望三月这几天平平安安"], "39723547474": ["想知道海边那些小动物身体里长什么样", "希望老师能多讲一点，哪怕我们意见不同", "希望那个学生将来别忘了我教他的东西", "希望学园里的书能保存下去"], "84816746412": ["想把收集的甲虫全部认出来", "希望这次出海不要晕船", "希望能把这本书写得让人挑不出毛病", "希望花园里的蚯蚓实验能做完"], "38991290400": ["希望能在摔跤比赛里赢一次", "希望老师能平安无事", "希望学园能一直办下去", "希望能写完最后那篇对话"], "38313557718": ["想跟父亲学好雕石头", "希望能在战场上把战友带回来", "希望今天在集市上能遇到一个愿意和我辩到底的人", "希望我走以后，朋友们别太难过"], "83577773326": ["希望父亲今晚别再逼我练琴到天亮", "希望能去维也纳，见见那位大师", "希望耳朵能再听清楚一点", "希望新写的这首曲子，有人能听得懂"], "83150908241": ["希望下一站的宫廷里也有人喜欢我弹琴", "希望大主教能放我走", "希望这首委托的曲子能按时写完", ""], "78123519997": ["希望能像父亲一样弹好琉特琴", "希望教堂里那盏吊灯再多摆一会儿", "希望明晚天晴，能再看看木星", "希望眼睛还能再看清楚一点"], "87213451893": ["希望能偷偷上完那门不让女孩上的课", "希望能攒够钱去巴黎读书", "希望那间漏雨的棚屋里的实验能有结果", "希望战场上的伤员能更快被查出伤在哪里"], "36732476290": ["想知道水为什么总是往低处流", "希望书库里的书能都读一遍", "希望少些人为了名声争来争去", "希望出了这道关就能清清静静地走"], "87896429107": ["希望父亲能把画笔交给我", "希望下个月能付得起画室的房租", "希望这幅画能让人看见那座城发生了什么", "希望还能每天画画，一直画下去"], "86696014945": ["希望家里那只猫的背上再冒一次火花", "希望能去美国，见到那位发明家", "希望能把电送到每一户人家", "希望窗台上的鸽子今天也来"], "58897792085": ["想学会舞剑，像侠客一样", "希望能走遍天下的名山", "希望能有人陪我喝酒看月亮", "希望能再一次被召回长安"], "84816783859": ["希望能借到更多的书，晚上就着火光读", "希望能在法庭上为人说句公道话", "希望这个国家不要分成两半", "希望战争结束后，大家能放下仇恨"], "87303500653": ["希望不再说谎，也不怕黑", "希望坐火车时不会再被赶下车", "希望人们不用武器也能争回公道", "希望这片土地不要因为信仰分裂"]};
for(const [id,list] of Object.entries(FAMOUS_OWN_WISHES))list.forEach((text,stage)=>{if(text)wishLines(`own-${id}-${stage}`,'famous','{}',text);});
// a few lives took a turn: [from month, to month, wish group]
const FAMOUS_WISH_SPECIAL={89369473026:[[14*12,26*12,'famous-painter-youth']]};
const FAMOUS_WISH_ROLES=[[/SOCCER|BASKETBALL|TENNIS|BOXER|MARTIAL|SWIMMER|ATHLETE|CRICKETER|RACING|SKATER|WRESTLER|GYMNAST|CYCLIST|GOLFER/,'athlete'],
  [/PAINTER|SCULPTOR|ARCHITECT|DESIGNER|COMIC ARTIST|PHOTOGRAPHER/,'artist'],[/COMPOSER|MUSICIAN|SINGER|DANCER|CONDUCTOR/,'musician'],
  [/WRITER|JOURNALIST|POET/,'writer'],[/FILM DIRECTOR|PRODUCER/,'director'],[/ACTOR|COMEDIAN/,'actor'],[/EXPLORER|PILOT|ASTRONAUT|PIRATE/,'explorer'],
  [/BUSINESS|ECONOMIST/,'business'],[/MATHEMATICIAN|PHYSICIST|ASTRONOMER|CHEMIST|BIOLOGIST|GEOLOGIST|INVENTOR|ENGINEER|PHYSICIAN|COMPUTER/,'scientist']];
const FAMOUS_WISH_BY_CATEGORY=['scientist','philosopher','ruler','general','minister','religious',null];
// Append this wish after the existing entries to keep old save and gift IDs stable.
const WU_ZETIAN_EMPRESS_WISH=catalogWish('想等陛下身子好些，一家人安安稳稳吃顿饭','famous');
const CHIANG_WISHES=["希望母亲少为家里的事操心", "想把军事课程学好，早日回国", "希望自己能带好手下的队伍", "希望手下那些将领能真正听从我的调遣", "希望今晚能少收到几封战事失利的电报", "想知道自己究竟是从哪一步开始走错的", "希望手头的事情能一件件安排妥当", "希望有一天还能回故乡看看"].map(text=>catalogWish(text,'famous'));
function famousWish({id,historical},age,year){
  const profile=historicalProfile(id);
  if(profile){
    const stage=profile[3].findLast(([fromAge])=>age>=fromAge);
    // The age and person already determine this wish, so gift codes do not need a new wish ID.
    return stage?{text:stage[1],kind:'famous',id:0}:null;
  }
  if(id===CHIANG_ID){const a=age/12;return CHIANG_WISHES[a<14?0:a<24?1:a<37?2:a<49?3:a<61?4:a<68?5:a<81?6:7];}
  if(historical.qid==='Q9738'&&year>=655&&year<684)return WU_ZETIAN_EMPRESS_WISH;
  const role=FAMOUS_WISH_BY_CATEGORY[historical.categoryIndex]??FAMOUS_WISH_ROLES.find(([re])=>re.test(historical.occupation||''))?.[1]??'other';
  const stage=age<14*12?0:age<30*12?1:age<55*12?2:3,special=FAMOUS_WISH_SPECIAL[id]?.find(([from,to])=>age>=from&&age<to);
  const group=special?.[2]??(FAMOUS_OWN_WISHES[id]?.[stage]?`own-${id}-${stage}`:`famous-${role}-${stage}`);
  const wish=wishChoice(group,randomFor(id,0x3a11c5^Math.imul(age,0x9e3779b9)));
  return correctedHistoricalWish(id,historical,age,year,wish);
}
const WISH_BY_ID=[null,...WISH_CATALOG.values()];
const RECENT_WISH_LIMIT=99;
function rememberWish(history,id){
  return [...history.slice(-(RECENT_WISH_LIMIT-1)),id||0];
}
function applyWish(person,id){
  // Replace the old wish on this version of the card even if a gift supplied it explicitly.
  if(historicalProfile(person.id)||person.id===CHIANG_ID||person.wishId===WU_ZETIAN_EMPRESS_WISH.id)return person;
  const wish=WISH_BY_ID[id];
  if(!wish||wish.kind!==person.wishKind)return person;
  const next=person.historical&&wish.kind==='famous'
    ? correctedHistoricalWish(person.id,person.historical,person.age,person.year,wish)
    : wish;
  return {...person,wish:next.text,wishId:next.id};
}
function availableWish(person,seen){
  if(!person.wishId||person.wishKind==='famous')return person;
  const recentGoals=new Set([...seen].map(id=>WISH_BY_ID[id]?.goal));
  if(!seen.has(person.wishId)&&!recentGoals.has(WISH_BY_ID[person.wishId].goal))return person;
  const pool=WISH_GROUPS.get('variant-'+person.wishKind);
  const rng=randomFor(person.id,0x275694a1^Math.imul(person.age,0x7feb352d));
  const start=Math.floor(rng()*pool.length);
  let fallback=seen.has(person.wishId)?0:person.wishId;
  for(let i=0;i<pool.length;i++){
    const wish=pool[(start+i)%pool.length];
    if(seen.has(wish.id))continue;
    if(!recentGoals.has(wish.goal))return applyWish(person,wish.id);
    fallback ||= wish.id;
  }
  return applyWish(person,fallback);
}

function wishChoice(group,rng){
  return pick(WISH_GROUPS.get(group),rng);
}
function commonWish(group,rng){
  return pick(COMMON_WISH_ITEMS[group],rng);
}
function wishFor(identity,age,year,attributes){
  if(age<72)return null;
  if(identity.historical)return famousWish(identity,age,year);
  const rng=randomFor(identity.id,0x51d729a3^Math.imul(age,0x9e3779b9));
  const wish=pickWish(identity,age,year,attributes,rng);
  if(attributes[1].score>=25||wish.common&&!/[，。]/.test(wish.text))return wish;
  return wishChoice((rng()<.2?'direct-':'variant-')+wish.kind,rng);
}
function pickWish(identity,age,year,attributes,rng){
  const [body,intellect,happiness,fame,,luck]=attributes.map(attribute=>attribute.score);
  const child=age<168,elder=age>=720,forage=year<-8000,modern=year>=1880,money=year>=-500&&(modern||!['tribal','woven'].includes(PROFILES[identity.profile][3]));
  const healthChance=body<=20?.40-body*.01:body<=40?.10:.027;
  if(rng()<healthChance){
    if(!child&&money&&rng()<.22)return commonWish('health',rng);
    return wishChoice(child?'healChild':money&&rng()<.38?'care':'health',rng);
  }
  const cherishChance=happiness>=80?.28+Math.min(.12,(happiness-80)*.006):.065;
  if(rng()<cherishChance){
    if(!child&&rng()<.20)return commonWish('cherish',rng);
    return wishChoice(child?'childCherish':'cherish',rng);
  }
  if(child){
    if(rng()<.16)return commonWish('child',rng);
    if(rng()<(forage?.24:.09))return rng()<.50?commonWish('food',rng):wishChoice('food',rng);
    return wishChoice('child',rng);
  }
  if(!modern&&rng()<(forage?.24:.17)){
    return rng()<.52?commonWish('food',rng):wishChoice(forage?'food':'farm',rng);
  }
  if(money&&rng()<(modern?.18:.11))return rng()<.48?commonWish('money',rng):wishChoice('money',rng);
  if(elder&&rng()<.27)return wishChoice('elder',rng);
  if(luck<=16&&rng()<.13)return wishChoice('quiet',rng);
  if(fame>=85&&rng()<.22)return wishChoice('quiet',rng);
  if(intellect>=80&&rng()<.15&&year>=-2500)return wishChoice('learn',rng);
  if(forage)return wishChoice(pick(['forage','strength','food','travel'],rng),rng);
  const choices=modern?['work','memory','travel','learn','strength','quiet','modern','modern']:
    ['farm','work','memory','travel','strength','quiet'].concat(year>=-2500?['learn']:[]);
  return wishChoice(pick(choices,rng),rng);
}


function lifespanSurvival(months){
  if(months<1)return 1;
  if(months>=122*12)return 0;
  const underFive=1-Math.sqrt(Math.min(1,months/59));
  const youth=(clamp((months-59)/120,0,1));
  const young=1-(Math.sqrt(.64+.8*youth)-.8)/.4;
  const years=(months+.5)/12;
  let last=0,survival=0;
  for(const {epoch,last:end} of BIRTH_PERIODS){
    const [start,,,,,infantRate,youngRate,mean]=epoch;
    const spread=start>=1951?13:16;
    const adult=months<180?1:.491*gompertzSurvival(years,mean+1.8)+.509*gompertzSurvival(years,mean-1.8);
    survival+=(end-last)/TOTAL*(infantRate*underFive+youngRate*young+(1-infantRate-youngRate)*adult);
    last=end;
  }
  return clamp(survival,0,1);
}
function validKey(key){
  if(typeof key!=='string'||!/^\d{1,12}:\d{1,4}$/.test(key))return false;
  const [id,age]=key.split(':').map(Number);
  return supportedPersonId(id)&&age<122*12&&!retiredHistoricalIds.has(id);
}
// Shared rules initialize in the same order in both runtimes.
const PX_W=84,PX_H=44,ISO_OX=42,ISO_OY=-8;
const NATIONS={
  CN:['中国','CN'],JP:['日本','JP'],KR:['朝鲜','KR','韩国',1948],KP:['朝鲜','KR'],VN:['越南','VN'],MM:['缅甸','MM'],KH:['柬埔寨','KH'],LA:['老挝','LA'],TH:['泰国','TH'],
  PH:['菲律宾','PH'],ID:['印度尼西亚','ID'],MY:['马来西亚','MY'],UG:['乌干达','UG'],TZ:['坦桑尼亚','TZ'],RW:['卢旺达','RW'],BI:['布隆迪','BI'],KE:['肯尼亚','KE'],ET:['埃塞俄比亚','ET'],
  TR:['土耳其','TR'],EG:['埃及','EG'],SD:['苏丹','SD'],MA:['摩洛哥','MA'],DZ:['阿尔及利亚','DZ'],TN:['突尼斯','TN'],LY:['利比亚','LY'],
  IN:['印度','IN'],INS:['印度','INS'],IND:['印度','IND'],PK:['巴基斯坦','PK'],BD:['孟加拉国','BD'],NP:['尼泊尔','NP'],LK:['斯里兰卡','LK'],
  AU:['澳大利亚','AU'],NZ:['新西兰','NZ'],POLY:['波利尼西亚','POLY'],GB:['英国','GB'],IE:['爱尔兰','IE'],RU:['俄罗斯','RU'],UA:['乌克兰','UA'],BY:['白俄罗斯','BY'],
  DE:['德国','DE'],PL:['波兰','PL'],CZ:['捷克','CZ'],AT:['奥地利','AT'],HU:['匈牙利','HU'],RO:['罗马尼亚','RO'],RS:['塞尔维亚','RS'],SK:['斯洛伐克','SK'],NL:['荷兰','NL'],CH:['瑞士','CH'],
  ES:['西班牙','ES'],PT:['葡萄牙','PT'],GR:['希腊','GR'],BG:['保加利亚','BG'],AL:['阿尔巴尼亚','AL'],IT:['意大利','IT'],FR:['法国','FR'],
  MX:['墨西哥','MX'],GT:['危地马拉','CAM'],HN:['洪都拉斯','CAM'],SV:['萨尔瓦多','CAM'],NI:['尼加拉瓜','CAM'],CU:['古巴','CU'],HT:['海地','HT'],DO:['多米尼加','DO'],JM:['牙买加','JM'],
  US:['美国','US'],USN:['美国','NAM'],CA:['加拿大','CA'],BR:['巴西','BR'],PE:['秘鲁','PE'],BO:['玻利维亚','BO'],EC:['厄瓜多尔','EC'],CO:['哥伦比亚','CO'],CL:['智利','CL'],
  IQ:['伊拉克','IQ'],SY:['叙利亚','SY'],LB:['黎巴嫩','LB'],JO:['约旦','JO'],PS:['巴勒斯坦','PS'],IL:['以色列','IL'],SA:['沙特阿拉伯','SA'],YE:['也门','YE'],OM:['阿曼','OM'],
  IR:['伊朗','IR'],AF:['阿富汗','AF'],NG:['尼日利亚','NG'],GH:['加纳','GH'],CI:['科特迪瓦','CI'],BJ:['贝宁','BJ'],ML:['马里','ML'],NE:['尼日尔','NE'],BF:['布基纳法索','BF'],SN:['塞内加尔','SN'],
};
const PLACE_NATIONS={
  关中:[['CN',1]],四川盆地:[['CN',1]],江淮:[['CN',1]],珠江流域:[['CN',1]],长江流域:[['CN',1]],黄河流域:[['CN',1]],
  日本列岛:[['JP',1]],朝鲜半岛:[['KR',3],['KP',1,1948]],
  中南半岛:[['VN',1,,,'vietnam'],['MM',4],['KH',2],['LA',1]],湄公河流域:[['TH',1,,,'thai'],['KH',3],['LA',2]],
  菲律宾群岛:[['PH',1]],马来群岛:[['ID',8],['MY',2]],
  东非大湖区:[['UG',3],['TZ',3],['KE',2],['RW',1],['BI',1]],东非沿岸:[['TZ',2],['KE',1]],东非高原:[['ET',5],['KE',2]],
  安纳托利亚:[['TR',1]],尼罗河流域:[['EG',6],['SD',2]],马格里布:[['MA',3],['DZ',3],['TN',1],['LY',1]],
  南印度沿岸:[['INS',9],['LK',1]],德干高原南缘:[['INS',1]],德干高原:[['IND',1]],印度河流域:[['PK',8],['IN',2]],恒河平原:[['IN',7],['BD',2],['NP',1]],
  南太平洋沿岸:[['AU',2],['NZ',1]],波利尼西亚群岛:[['POLY',1]],澳洲东岸:[['AU',1]],
  不列颠群岛:[['GB',8],['IE',2]],东欧平原:[['RU',6],['UA',3],['BY',1]],中欧平原:[['DE',5],['PL',4],['CZ',1]],伊比利亚半岛:[['ES',4],['PT',1]],
  地中海北岸:[['GR',1]],多瑙河流域:[['AT',3],['HU',3],['RO',2],['RS',1],['SK',1]],巴尔干半岛:[['GR',3],['BG',3],['AL',1]],
  意大利半岛:[['IT',1]],法兰西:[['FR',1]],莱茵河流域:[['DE',5],['NL',2],['CH',1]],
  中美洲:[['MX',4],['GT',3],['HN',1],['SV',1],['NI',1]],加勒比海沿岸:[['CU',3],['HT',2],['DO',2],['JM',1]],
  北美东岸:[['US',9],['CA',1]],北美内陆:[['US',8],['CA',2]],北美西岸:[['US',8],['CA',2]],北美大陆:[['USN',1]],
  南美大西洋沿岸:[['BR',1]],墨西哥高原:[['MX',1]],安第斯山地:[['PE',4],['BO',2],['EC',2],['CO',2],['CL',1]],
  两河流域:[['IQ',7],['SY',2]],伊朗高原:[['IR',8],['AF',1]],阿拉伯半岛:[['SA',6],['YE',3],['OM',1]],黎凡特:[['SY',3],['LB',1],['JO',1],['PS',2],['IL',2,1948]],
  几内亚湾沿岸:[['NG',5],['GH',3],['CI',1],['BJ',1]],尼日尔河流域:[['ML',3],['NG',3],['NE',2]],西非草原:[['ML',3],['BF',2],['SN',2],['NE',1]],
};
const nationCache=new Map();
const BIRTH_GEOGRAPHY_MASS=[[6684310890,0,0,0,0,0,0,0,0,0,0],[501096219,116168160,76999232,0,68158494,43400910,46027791,36647135,28664791,22308789,28609599],[365141586,4273882109,12938022304,5757914382,1377571091,4201698547,1885870051,6392340390,836539297,338762809,792606022],[362811639,1819793776,9004082816,3624607321,440019089,2603081400,910763744,2293691392,595963899,88173578,882077669],[289783114,535077072,3481829346,1989650207,361697985,1750030279,298892434,1033218261,384344389,35315524,715641818],[73389974,120507233,887886663,491709882,156725580,524870854,59258951,61037484,108888832,8261769,206278506],[99309958,110758708,830802599,1067952631,149153899,670702011,49293423,115922249,116649474,90975919,141195756],[95561627,77671190,545650749,658846536,95948445,585274610,38210966,169922897,106536654,6672453,87353954],[90090796,92324843,573186782,673673278,127122703,673173621,52214165,322615209,167041469,12225621,100860833],[338811579,273249549,1362602278,980628903,138679201,415137778,168304458,626219689,453082372,20192016,383448931],[115872267,64849144,333872062,142327420,18884984,64588480,43344257,129423438,98040206,5247615,144100534],[162957687,92084841,379007935,159501784,20094350,76625532,62060715,147401051,115453763,7070132,215905803],[57840701,29376281,117626240,28750025,5124056,20404366,19336418,43577656,33315005,2275815,76303575]];
const BIRTH_GEOGRAPHY_ACCEPT=[[0.882538,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0],[0.815746,0.886275,0.571764,0.0,0.467635,0.864465,1.0,0.0,0.786894,0.431706,0.44911],[0.091434,0.604547,1.0,0.603997,0.341569,0.689632,0.633048,1.0,0.5677,0.324118,0.307584],[0.283045,0.648058,0.95361,0.489564,0.608345,0.682614,0.846657,0.372634,0.700018,0.146017,0.592475],[0.470314,0.484507,0.736464,0.604059,0.592453,0.82742,0.72255,0.349206,0.704389,0.121666,1.0],[0.59998,0.49468,0.8226,0.581519,1.0,0.88237,0.577274,0.103913,0.64334,0.114697,0.871154],[0.642816,0.359983,0.637129,1.0,0.753508,0.843136,0.380199,0.125004,0.545674,1.0,0.472124],[0.683539,0.464943,0.605542,0.913044,0.717383,0.962815,0.542806,0.140616,0.688408,0.101311,0.537962],[0.551276,0.472788,0.544169,0.931778,0.948618,1.0,0.634532,0.171292,0.769482,0.1588,0.398531],[0.827778,0.782173,0.632718,0.827087,0.63105,0.564079,0.857467,0.171558,1.0,0.146607,0.677535],[0.979054,0.825398,0.661772,0.618045,0.442439,0.536564,0.785523,0.157657,0.841881,0.169415,0.943462],[1.0,0.945808,0.606223,0.62468,0.424592,0.513683,0.907612,0.144896,0.800038,0.184193,0.977759],[0.980316,1.0,0.649539,0.453147,0.435733,0.518114,0.781028,0.141974,0.765122,0.196504,0.890751]];
const BIRTH_GROUPS=['东非','西亚','南亚','中国','东亚其他','欧洲','北非','美洲','东南亚','大洋洲','西非'];
const BIRTH_GROUP_WEIGHTS=BIRTH_GROUPS.map((_,i)=>[BIRTH_GEOGRAPHY_MASS.reduce((sum,year)=>sum+year[i],0),i]);
const BASE_CARD_WEIGHTS=[1000,500,100,10,1];
const NAME_PACK_WEIGHTS=[2*BASE_CARD_WEIGHTS.slice(1).reduce((a,b)=>a+b,0),...BASE_CARD_WEIGHTS.slice(1)];
const PACK_KINDS={
  base:{name:'基础包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null},
  africa:{name:'非洲包',groups:[0,6,10],weights:BASE_CARD_WEIGHTS,lon:20},
  asia:{name:'亚洲包',groups:[1,2,3,4,8],weights:BASE_CARD_WEIGHTS,lon:95},
  europe:{name:'欧洲包',groups:[5],weights:BASE_CARD_WEIGHTS,lon:15},
  americas:{name:'美洲包',groups:[7],weights:BASE_CARD_WEIGHTS,lon:-75},
  oceania:{name:'大洋洲包',groups:[9],weights:BASE_CARD_WEIGHTS,lon:145},
  rare:{name:'稀有包',groups:null,weights:[0,500,100,10,1],lon:null},
  gold:{name:'黄金包',groups:null,weights:[0,0,0,1,0],lon:null},
  past:{name:'前世回忆包',groups:null,weights:NAME_PACK_WEIGHTS,lon:null},
  namesake:{name:'同名之缘包',groups:null,weights:NAME_PACK_WEIGHTS,lon:null},
};
const packKind=key=>PACK_KINDS[String(key).split(':')[0]]??PACK_KINDS.base;
const packCards=key=>Number(String(key).split(':')[1])||1;
const RANK_SOURCES=ABILITIES.concat(ATTRIBUTES).map(entry=>({
  offset:entry.offset,inverse:inverseRankMultiplier(entry.multiplier),
}));
const INNATE_RANK_SOURCES=RANK_SOURCES.slice(0,TRAITS.length);
const HISTORICAL_TIERS=Array.from({length:RARITIES.length},()=>[]);
const FAMOUS_PACK_POOLS=new Map();
const LONGEVITY_IDS=[
  [

  ],
  [

  ],
  [
    99623255785,99344305956,99205208881,98335410307,94867361390,95293910643,98451534946,90736964560,93227664822,96307783790,
    95354975135,99474688259,97862507643,92341044780,90080638267,92661971444,95759620705,99160014223,95539536911,96208314612,
    98568596733,98995442150,90783716558,97174944775,98873361952,94289004105,98050052438,91590253707,97852628561,90524446618,
    88968250430,97974429915,99852252468,92021681709,95362729145,99542245167,97266798901,96921769515,98521958192,98883085424,
    89286862728,99988789762,99619688603,98712479334,90306130886,99637657921,99713571970,99555258808,91073994993,99332906943,
    90434723612,95097060532,98231116933,95967826368,91241850555,93807669756,92234212240,89321381151,94660043060,98177810385,
    94334858245,99074667825,94137581123,99063667928,98110728316,94407055474,89982882756,98773309367,98858853581,90031123683,
    95084662703,88987323782,96634170771,99795358093,95302224974,94633467622,98246457107,91678855538,90944541173,99968172280,
    89701226270,90143101045,98638286386,93909144963,99834592888,95980411290,99268433341,99133126567,99716668888,97323479490,
    99062918647,98996995938,99676108427,98880879926,97825382012,92237362710,98334239075,99511457288,94112790784,99963832533,
    99391247928,99640412329,99473756214,91381933317,98847216068,97941375957,98972768340,99434025960,91738905005,99048295376,
    99989247230,98576606450,97397524691,89738139747,92370574894,99239367590,98208327829,98605165270,88689772858,98300077240,
    90919801303,95586216386,99003007257,99436917185,98690414540,99966146205,99023418805,97777200712,90992393232,98591780610,
    99679510204,93987622944,97958276446,98939423758,89357828286,99699707717,97309236645,94459896315,94760651710,94417741195,
    98171979240,99044063558,98191310645,99102497405,98892257198,95257730993,95679970264,99877135438,99074428469,95282227671,
    98202973880,97302085262,98147792219,99251877710,99674082836,98453852099,87593046518,97031772348,98165257178,95072498315,
    89027973297,95868701427,88265689595,99332655652,99803021711,99051243750,96891454183,99691226659,99553789285,98458103985,
    95815289647,90983990704,87960176287,99902421551,91822613042,99862161906,99973352640,99038283587,95824112513,99975127321,
    88262045941,98102422494,99854190279,98681819895,91836544654,96261470818,90702133890,93384329211,98925961924,98061536519,
    98899181583,94090272001,90357493103,93819439912,90130377871,92731427395,99941794977,94189969590,99155726493,92165708365,
    99809916243,99381370455,98016582931,95746545581,97217734808,93756988832,93900170821,99871224873,92118074625,87540862919,
    94204679712,99532942211,90651901598,89044187044,89407281229,97250914932,99423831403,98940166546,99809907423,92089965775,
    99011676743,99795633956,97450109320,99962650205,97844856914,92232825013,95277958684,98964134040,99846128374,93348119199,
    91121133340,91252707538,99905371847,98865827473,99666542425,99208504071,99535671445,99687327767,95014408651,95851691020,
    99106423459,95466176120,97323622909,99807257884,89732339957,99089950030,89219654789,89266835175,98823359773,91419317552,
    99544146638,95544879700,90103917046,93291084051,95278727993,99174583792,98560410633,96164338189,99116089521,99639438656,
    99432416747,98159994735,89137873491,99344627203,97953452238,99089283372,93425410780,98401176273,97642724165,94368878448,
    99611517831,99328690471,99262547983,99588577629,99805363251,98298165420,93016373499,99365307291,99815917294,93185945367,
    98300161491,89226388483,94241167201,92539489977,99127547697,88864157890,89326577017,98619716573,99274624261,97259247415,
    95113335095,90097798122,99809428471,98957080020,99394671094,98310559690,99537779044,98856136022,89200991905,90123769826,
    98583232819,93971756240,95854349430,98626762993,99541169885,95708233762,99655384871,90100276358,99194657580,99088106595,
    94481777089,98346702804,93336345450,98510617542,89709048743,97270813220,98496560400,97124228038,92499544678,97321812042,
    89223122474,91300345897,99333347972,98718508547,95549111168,87717421540,95144278947,99106063267,99933359777,99659310414,
    95466686881,95161777610,94948134377,98808975228,99717923992,97923945330,98553112447,89267232500,98694739551,99168870108,
    90100843995,99135860729,90111148815,95841576719,99396795786,99344836233,99506422754,97076075375,98330186241,96763689101,
    99957150633,99936464891,96076444734,97757047178,97927884236,98515309551,99065029827,98725852686,93120478240,98311802285
  ],
  [
    89030448267,97187727662,95893293332,91498424816,90887342589,98604806576,89178936984,99010110553,98399522755,89085569958,
    98796273003,98965763932,89549150262,95428821972,99118649312,99427630156,96617082076,89604711786,97576340856,91983963098,
    99300020972,98461068074,95953418865,97859591592,89906712188,93689714298,87934458042,91582448823,91018235807,96153406250,
    99993531206,99974466859,99875674745,91911755590,87808646010,99126521842,99617085678,97964549752,98247744619,89710971026,
    99248095856,98497002612,92312023344,93564228885,98111977073,99022753575,98224842110,91726922601,99005097997,98189921913,
    89624126249,91668209801,97548468704,99681079959,99852306778,98807787319,98996831344,95602461964,97632508488,87697470338,
    99610126266,99692714769,92690861717,93484083675,94012729885,99777406981,97079864131,99136929328,93124568997,96665626609,
    97015184125,98998279607,92432246004,87956853577,91005175686,99244070956,90736902105,89507017882,98383938091,98860612427,
    90571770199,99875060256,89290930579,98562801576,92568194871,99648602903,94937816291,97833646491,90771183929,97977168065,
    87407633464,98417149490,88266150976,93586314788,91910058279,98471714644,94120153296,89183662649,89289945462,98407889458,
    99287821543,91425221334,98571773400,99141725665,89454469699,99684501763,92081191870,95150992177,99396041223,90952751978,
    98373353625,90154394499,98326779543,99401844858,99656175668,91732700072,99111416193,93388703156,90748209682,99980703898,
    99094743129,98846460894,99747283176,89132113527,99564258012,98931281183,96921566008,97432743872,98924318977,95551799497,
    99562970906,98502249809,91959436602,99291017664,99341709221,97539996560,99988276778,97167945531,94286408853,99224874973,
    98707503438,97713399429,88523987203,92662631274,98704128613,98040922152,99233609454,90323612272,98248907533,99170526747,
    91985698776,90695689083,99795744173,92525258783,88026192984,93491689171,93270928979,92449938458,98302779429,97334270774,
    90060817326,98783196952,97336539907,96456247693,97940767089,99148502473,98620189334,93159938102,91830105782,99437479969
  ],
  [
    90726117426,89397881325,99866628889,89987862387,99630223877,99454201692,89465179726,94525481606,90067026990,98158425416,
    96810179356,99512896174,99237400555,99879982602,99827920466,98685415526,99814981514,93573533739,93804691892,99677274353,
    99817343842,98706423204,99319319669,89207792857,99929202878,89442540197,99615402424,91422667863,99694862749,91438944620,
    99371256430,90254038805,99418247571,99866171524,99858518767,99392276416,98568113447,98030411307,95510804561,99222477404,
    98514976579,96441424959,99221960769,98331853093,98135751612,99033237630,98258248272,97654662978,99154657277,98727545926,
    91767760782,99693232370,97773378123,92365474866,90883879363,99848938838,99748477602,99603129386,98740288202,98887978716,
    97724835339,99687799948,99779493493,99831730324,97063631453,98244357762,87928821644,97435849361,94549187460,95999854256,
    97041899973,99153460932,98858761491,99639254591,99509230358,99677989419,96556497625,99116212609,98169389460,99519036331,
    91734670366,89887692284,92498507134,89441469419,93882497336,99322699120,98533090548,99913988912,89719971744,95235846650,
    99856328134,89834570162,98639137519,99640788542,99030402058,91664155580,98211920829,99848978753,89678964892,99670861027,
    94012914692,97849320019,99307338103,98958602064,99304026338,98296814430,99900413991,99990423292,99796437861,99918014070,
    94450498805,91877859092,99975909718,97884155469,97714387279,91878468562,97501006753,98779979199,99724571449,88992431671,
    99832010866,98768071550,99708003981,94362065903,99778225761,99951482805,90627866822,99528025405,90667881910,95948446068,
    93599064220,90239216116,99816338682,99545810018,98769641502,98304372315,87265129149,97171107470,99849903070,99620945372,
    99602811091,98929253800,98609080648,98428353172,99309761464,97773246615,89794511197,90646425542,99179670690,99985503885,
    93657869851,99624486006,90579985910,97695545132,88287335480,89477746554,97604305918,98470013072,88226764287,96133156684,
    89520018587,95268327160,99912543589,98636537342,90075517547,99403394433,99483499596,99290265795,97658535016,98795707715,
    97406168434,95134507516,98683426792,91501662046,99823106770,90960802856,99117676986,99467134575,93785091169,98139726415,
    98316707317,91720556987,99180211582,96985791713,90768310835,97170546898,92681879683,93487861068,99392917491,91184551564,
    96176727822,98857420677,90233035706,91238897698,96296265857,99361848599
  ]
];
const GIFT_INVERSE=inverseRankMultiplier(GIFT_MULT);
const giftId=slot=>Number(((BigInt(slot)-GIFT_OFFSET+TOTAL_BIG)%TOTAL_BIG)*GIFT_INVERSE%TOTAL_BIG)+1;
const REGIONAL_RESERVES=[[[["4883705376:12","7263675647:8","1376594112:261","99648324779:3","1163025257:395","789185917:329","2069788157:210","4663970830:174","760542868:92","4522611034:94","5062201060:164","3966627295:16","75675263089:514","99080465552:83","4056655609:130","805903091:201","1468516702:373","2601755285:4","26468897601:436","449845645:12","92518501834:271","503536463:11","90687160929:136","4781172323:39","72550797031:664","81883415789:30","231736546:3","1132486740:59","87992680666:740","4145094923:20","159859083:734","6697446837:143","44090254687:32","5406058673:432","6903623451:478","2934011480:700","98311554932:91","2275798010:23","5971518620:28","5127187339:0","85222117339:14","7450207469:95","96209335977:14","5628890502:0","3566240130:701","96587971847:70","1157396483:4","821708986:0","3222337176:5","6344466379:46","31070330023:175","4354811549:264","972496805:69","5274882329:190","93656574278:326","4508532765:313","6321694395:0","1999728747:3","2974818559:685","6556630079:25"],["95635377277:120","5244608674:87","37830437:115","1868086611:48","4538355662:1","59012398470:15","5316387045:73","7556903398:395","240201801:322","4189608945:22","5807978357:8","5601891225:108","4764764340:419","1862696747:0","54546719131:629","5937482812:4","3090948090:566","6586193344:9","2737589691:18","4660906771:750","81154935704:6","66830522452:47","1265190905:10","2362452391:52","3484548718:412","898488488:585","5386171676:1","82197374399:686","99855447610:8","6795757972:167","99636852319:0","2005728611:496","4645983888:0","35349904:4","1963759563:120","80910909726:36","93826723405:434","88292179764:61","3262581851:229","4049807084:89"],["111546071:0","4670598843:3","23584509936:0","615615973:4","715122733:416","70646756307:8","97378973924:0","2463844859:5","1675547083:1","6157931792:22","6273208920:3","19705616758:2","47142864788:5","1456224769:0","4511724186:0","3676667937:0","38330779107:9","330443005:0","2494878805:124","2726863268:275","4367849392:1","3132374840:0","5531130840:1","2588994357:4","4362711465:0","901340582:7","1215346202:4","1274632326:0","29693903242:0","1961975965:109"],["5389170170:0","6211493315:678","5010688906:480","73432252679:698","17777505035:0","4446628548:445","5089675512:3","2221194793:652","65239583949:72","52122458411:2","6704473973:0","25838425949:3","90305456552:4","5371087431:7","53655433161:82","3382225073:114","78628432846:0","6229915959:107","6517931730:19","92656168802:390","6290885151:77","2262419138:80","396529999:438","896446962:2"],["65379452346:676","933542722:306","3550335678:365","234883246:419","5464964738:676","5951182117:162","794992977:150","4242256212:509","2277643408:461","2828316924:633","37886648618:679","1810081994:849","6663743914:30","6267510199:725","506449249:705","94892896206:116","4661152447:409","87370912961:787","3003265861:169","166028979:120"],["1741332615:630","1526547120:811","78471029047:620","284416880:442","5842068903:744","4362667685:779","7151164801:585","400134135:819","1359638618:612","1822013290:470","3408842394:696","3012856313:141","160940961:120","2999272226:811","6052818160:629","80375443713:712","2807564865:733","2866181373:644"]],[["33688560274:205","45215895519:128","69152193171:71","33646202132:28","64521963031:162","47947748848:608","41345951538:6","54589456837:8","76604272476:12","23934793253:12","67111272371:402","36730803595:5","35447955787:509","62457959342:489","69894106823:52","95182803623:368","43037896780:267","82937431575:479","52749536253:315","92606354761:591","56336895821:389","40319563962:139","85394556295:338","9717481945:133","33016070364:61","29593075823:159","26360272218:22","28586009591:148","57467032450:49","39837101823:27","77990170027:332","21170111063:23","75381240604:29","61230905608:12","12115387389:26","54039873761:499","55994540153:659","78315222702:12","25897085984:51","73047261670:8","82999658135:326","73274434023:476","43737290802:15","61263325306:150","14020825899:23","49134723494:0","9485867789:61","30547019803:24","59929975273:8","58872357897:0","9976031894:10","18298481578:30","99467686021:23","92065633158:231","19878767901:272","73246625230:53","61835458508:362","28441817243:61","68517413637:98","14009785681:3"],["94316064516:17","8293567627:13","73457070855:139","50772969640:16","46403541124:58","24342325285:465","35717192230:86","33958783531:24","24777183674:40","51891912156:46","74939024923:1","18911862534:406","92993453149:191","55610629526:386","15979522057:16","44565045609:11","11701284447:0","91896527936:432","61143113790:292","27845985352:111","90386699358:763","55185905888:19","39190241122:0","11070937541:7","53644143311:48","27437370222:260","9897076831:104","56383687532:46","16421312808:48","61713907848:6","7973590051:0","19089796311:145","48100195972:679","99468827466:18","7945698179:628","46499340677:1","49450694098:2","50452217348:60","28542065806:148","71778956630:4"],["54485482762:5","85804671501:9","31520559564:9","70137256348:3","62979313105:41","20924809289:10","18617703181:122","24098673825:3","25910022127:373","63635922039:0","45793476930:59","74659682353:3","51915720514:6","71626621788:0","50966864503:0","78135361270:4","74585004695:0","28220497975:2","59054323814:3","76003149670:0","96887325907:269","7906896132:10","89623002512:0","93582234334:5","29630799804:0","60905535378:2","46691545935:0","50486560507:2","10779474147:3","82032320021:534"],["43716198918:0","65172161846:0","11156740422:5","14775827774:146","51069008284:142","23458975759:0","54356415193:0","19728915462:4","96404681116:332","48957206994:0","63061208363:653","13372018511:1","24442431208:3","37858552260:2","51886546389:9","47969918590:130","91733365562:197","64099626029:144","97611611804:171","52833118369:8","52527106442:0","75663633015:3","48043864233:11","17332247737:0"],["16844946487:102","67658379356:83","16317875167:411","76192113369:151","31338525899:129","46571166321:551","54411685431:503","13666645820:536","22843483392:108","55849429669:477","68881890461:427","29835829123:718","10184571236:784","25355292996:731","84749740385:501","10210771600:549","50956451651:752","52493624448:602","86224146899:693","13359198794:859"],["15225692274:122","70005051279:637","55506819416:727","39816073198:149","40524395768:691","42531588469:874","73274304510:812","86581506433:638","20033057618:167","31022469594:720","9595459820:834","42766274580:886","75029634851:912","22255285885:773","83058752523:88","14730101489:340","16405604053:676","11984363419:616"]],[["30009517828:8","17751395907:14","69015481151:684","60503806581:19","36558913201:732","37477089607:29","95659197773:37","15478347040:421","80014679391:17","93340456573:663","53495549414:16","23209161852:99","14118328775:709","49868505456:574","57046504294:0","8682717768:0","81173848014:10","22858329222:465","54650168708:8","34105410481:306","47513104226:562","24658289743:164","61463569754:1","82470628779:136","63076994362:6","34434007655:19","64468984925:63","58372899414:3","58357014457:15","13241064399:607","67670641052:304","85443779503:61","75966840466:220","64958163651:56","50933587452:360","62472708135:297","39878890183:0","63520450570:696","60110861325:230","23071319492:1","26431531309:82","31933474065:243","33122525624:0","21262484877:7","49351743789:303","75891109838:0","60620482466:637","49730298209:0","26665032137:3","70834050225:3","83912506861:6","48825532109:2","83121814593:59","74017850874:203","24953878657:62","98200128326:69","60767492556:294","69767186265:158","15882076426:198","31595730426:93"],["88019527498:1","92959071615:497","81307000216:0","81819237703:92","30294920473:103","18678362726:29","38787598765:203","48579397141:47","43089899943:511","34068375454:488","95695398055:154","84434186030:138","72955416740:108","96906082531:230","53938300151:80","28008228547:37","40264930910:9","65437979539:368","9505212768:19","18589996174:23","78470184891:103","8150811163:2","94502561648:422","11379795128:21","19443821044:31","81557707515:350","95818199598:397","62219240129:0","18134483102:610","54807818170:1","16561425507:308","93990207895:214","49255923775:19","78217974036:458","35412532350:209","98665664983:113","16753025697:5","62267858001:15","37070554045:4","57686262242:3"],["73314420565:11","32311227292:0","29974957675:5","25817147131:3","29912018666:2","48920756802:8","54153971755:1","39969074074:585","65437059227:4","73031974923:6","71443172747:0","67321457518:92","73418086001:0","48441789989:2","66963693697:738","62349147705:0","80009721587:0","30867557848:0","35865131387:0","20743774079:0","38191822202:0","62848269679:0","93516602822:256","62933396770:5","26275946696:9","12697365396:9","52350658495:2","40500426750:389","64135994714:226","51976838051:0"],["67684807292:77","52871952493:814","26141524076:0","34968457136:11","92118548552:4","29696634148:0","67919769621:749","65109854089:580","8287820355:2","10529907148:704","41834251326:92","85046171217:0","68292845073:109","22888881590:1","15756767920:2","64476367564:2","8051549982:0","43363878306:0","13567037238:0","66392848940:108","95366386958:286","16695276813:0","71104929483:0","54124629895:175"],["79867212906:112","58501870689:695","23594249374:553","16011038982:93","49979607635:467","52638267248:856","84886119494:726","67933318420:123","63819824833:800","48380538908:648","58579026589:434","12415688956:792","23969947607:785","88063671074:79","73549350961:157","77674223826:519","46137634011:744","29942267770:618","77537592461:448","73397497163:77"],["55998268925:431","19057308911:736","25698103831:108","26970561700:77","38154182444:410","19516670920:752","46048421098:145","12992945044:696","37854960525:484","62411728344:152","65179516328:792","22544322291:149","26470412114:641","47545369362:843","16812953682:453","60698770060:757","13234514262:735","7648140691:435"]],[["16232484711:9","88634299955:15","81576872021:198","76422013092:8","79270873566:46","34348914670:73","71017617138:1","39059287266:424","52147541163:352","54344945484:167","71863782468:7","23771399608:695","50416751407:661","58383380451:16","86289616533:474","70186673361:1","19822066579:157","56965110771:542","51812449758:23","76974000690:38","37177971588:4","71202840800:25","70184319194:2","18519935850:468","97599709194:195","95288647886:424","58257901947:468","93850147005:31","44151623995:10","15328306828:294","43564466307:8","51738131316:42","47004559477:483","51007718178:0","77736238503:439","19357153803:43","55214707041:15","83213071820:10","49634064201:577","44183863744:406","86023955247:279","79842628125:10","48574338016:368","67832180167:8","82894755722:171","79724757754:43","63320294095:21","46016074810:31","90625150279:12","92659954482:446","88752300712:524","15937642884:163","67252850312:237","31993348741:280","87317447407:730","81577124114:60","38496841182:24","96046818972:93","47445839625:69","18938662814:0"],["93821547517:21","17547617718:170","98061965347:116","85203286690:279","43911286045:1","95183634206:5","40299164446:5","78657164178:50","89686965704:313","56955533708:2","53402634418:12","85807403165:1","45121285410:90","44515869103:8","17433778136:656","90303821067:297","94540616142:157","85573565024:432","68646628375:107","39516565909:17","68944898448:264","87940242929:28","41562075598:0","88384121742:598","83582542188:362","36222479929:26","55487077428:202","67163868689:456","31757508984:811","78932046400:15","42437514447:344","56262498582:109","83483614941:377","30637732217:0","25164710741:41","59543267664:440","62450281152:793","57666773064:35","84772020839:0","48190943919:0"],["73516102557:0","77442924617:536","19036536655:2","61058455485:0","41594153153:15","44322838126:1","80552019569:1","57736615747:6","41303593111:330","95204208208:247","26973972723:2","36047519352:5","83579470440:5","19502825737:0","55460417268:1","36953523035:190","83243750739:0","78552825567:2","84530705209:4","85482640815:3","79559213724:9","55685003319:4","96126067121:2","44097243661:3","24318807513:1","75339393264:44","86694643678:470","42051624996:0","24951313507:113","56615626095:0"],["44406074972:589","41751257965:6","29276002188:0","27346137082:605","88778475756:0","26734739595:1","54864757079:138","77175724396:822","26371491746:72","45703037044:1","84203436436:2","21461941189:482","68555886189:0","67284510877:112","36968361174:0","35426877888:4","48176396739:6","68924954613:0","84063507836:736","66277898709:1","46575328941:74","29669245904:2","15040255656:1","61393965829:2"],["28399315727:731","84157145231:707","73877010360:798","91087155808:734","19685303406:480","89630695730:784","74860827660:651","70306557635:336","87947115510:863","88684709147:96","88008882135:695","61614014797:141","65768980747:117","84201486526:707","66009474959:434","27184615672:842","84568027813:797","33266092734:132","76515861744:586","72641712659:614"],["89087128608:959","15827219287:623","82634595652:666","89268204201:107","36102597968:93","91554490894:808","44984585543:118","22227770190:813","90042241304:632","53958813290:691","18317474881:814","65951256596:816","88205657371:104","16217280702:576","81812094968:808","50891148318:717","37863382783:622","66506687686:148"]],[["8239468940:32","12564345793:1","11273846018:281","12110346266:561","57452350507:5","91734714239:34","11045737921:5","63871017460:107","6813570733:0","90948682019:201","82758734198:0","75779237857:44","11143399266:162","62701568701:128","57209720213:40","70455582503:8","79129328753:43","10731033328:211","60271530584:23","57259567473:20","76696144384:258","87255238057:37","66612016711:0","10705994662:549","72054144847:6","73531173080:0","11622406294:397","94405909766:52","12351689307:79","86076446288:18","89396597168:216","70727275241:63","65716470261:507","89025226145:33","11145351272:397","69489349135:596","92677493161:319","77911150335:8","66746517463:0","12467022217:380","14205470026:26","9025904399:328","13671100269:75","12525967525:59","13796636855:13","11285435108:22","8317456807:614","12954254396:0","7830964658:237","57750121782:30","75699613907:577","13153215990:109","84586258628:52","64947888363:1","10687627357:515","79545595119:15","82856930064:42","9829840110:302","13567622507:64","73749699971:49"],["72391293412:607","13504946975:3","9261554500:319","11494047949:10","9156577045:280","12628478059:0","9906015238:4","8283462647:326","11513451545:197","68745881157:10","62689148681:113","13259334748:0","10483825288:184","72799766949:19","14207578669:83","12891691012:0","73010680280:161","82820988508:209","79792677969:54","70668221854:41","85513937682:517","59295135765:24","11164800111:358","80922227295:0","13432874785:184","75356111010:251","82446510455:3","78618837248:267","89670005376:808","63929948131:1","69055432198:49","11642929099:634","14022933478:95","11953079153:103","77318398079:12","63041829406:3","82420441920:0","7432639034:603","80488886614:39","13843486325:314"],["10449994494:286","11664661725:113","69239004689:0","8420904120:7","64816777853:646","12681161359:0","82549353547:0","8477914333:6","60271327685:0","8835317614:0","70316862066:0","8037929630:8","91467004138:10","69558093738:0","91087495339:608","79143738734:5","82647297698:0","10405187105:2","82705990183:10","13416233413:1","6948859662:2","87329160546:78","10433567285:805","70146775065:240","8957556380:1","14480563140:6","83847158922:2","80638880035:8","11156345937:1","11935661223:0"],["12957104045:0","89715199881:568","7701647711:5","60589406925:0","85817897992:9","59321437440:86","13607797948:8","12609805372:156","76381144287:0","14108945132:429","9030361098:1","65010839928:785","85789085579:522","69948331801:535","57845974274:4","12980314940:115","8146946746:134","12329857707:2","82915202593:0","9648977912:691","11251222987:676","14174752199:139","72775518821:0","70785299401:91"],["73850377687:486","9132900058:840","13491157245:1","82577441750:628","10147453159:139","80883626536:770","64115716201:786","87778671062:664","76331145013:749","83617706501:576","57077371686:649","91288327175:857","91279310490:914","9781455833:549","81029092589:675","9873757337:726","68117971685:665","12304575755:86","8021780718:833","10526828244:408"],["10454510117:625","72813199741:856","82153796987:497","82839756373:785","9492579688:715","14461026720:561","8626347537:113","88894599416:556","6813010879:451","8718500706:607","66189677832:862","13664915753:731","9650393528:824","76485591211:996","84295352223:658","80772987903:116","8500919558:801","87158283377:942"]],[["51289657723:0","41112645171:340","81059679465:407","37020801699:5","36646867222:61","74555458841:699","77336265847:231","44290649720:558","18600950729:13","46906542956:717","58366091995:500","33018078822:80","13320657872:290","64816028322:30","93904634180:435","82455535763:55","84295702344:325","96808949643:119","87095596749:142","8746868616:381","21326174415:11","89468235741:136","36848104148:332","82202645847:117","81592007079:36","81207557366:17","68005881523:213","91747253099:880","25434867154:179","69038604182:12","55212481882:710","83754374753:0","33260086023:1","70158961581:492","32765613238:660","66722589049:309","79539760023:19","54313578874:12","36274796715:16","87491068213:214","56791866231:2","29861018159:758","18723761147:635","13598650999:108","31968036075:75","81916455397:401","86273744712:5","80765991366:145","68875938664:140","87497152043:10","61280546645:254","55727703311:446","47059512398:191","68089875730:8","91448136012:2","84045740201:1","73061755851:20","88214197610:30","48799961494:17","85644744499:62"],["49324771532:4","41387459677:159","54911223597:1","79186684329:118","62615667474:432","10204039305:68","12523136585:23","13933072784:492","32172040046:1","70237483384:623","71273602943:0","40533681741:374","49183167975:142","74318608105:7","48989915982:332","47490993485:60","44420473044:0","68445545912:24","28251254590:4","85838083377:370","91212045596:601","97781282290:139","77558433063:0","20730750580:4","78307762594:2","34402029177:17","11731213790:160","91578845835:680","70943099883:20","21842781199:479","27968180658:3","61320177437:405","82972148986:72","70736137842:0","95521944128:357","47378131083:2","44918583408:36","30651648402:212","50068179822:136","93709401727:137"],["10215016579:3","18543255359:2","76179003481:565","75016527060:4","35875481196:284","82155738586:0","46003069570:4","89827526635:165","92034585752:750","66481453688:7","80204548859:3","53969628125:9","76690762763:8","86290166631:11","63983106421:1","52881497997:7","19132441482:2","96900687270:2","31159135614:5","39193357807:0","20372891670:2","51650750819:0","80588216536:110","81177100197:3","85071997257:1","88896277089:0","12910159160:270","45154115128:0","89776864491:4","57265312287:11"],["42071917215:128","56714322811:141","23651732978:72","88941499002:0","82779734464:718","79195252963:10","83365633400:0","49830029152:5","79683537117:87","10127541054:129","85829063504:21","86875625466:9","85583646369:0","60466174539:0","87992357940:875","52030576039:2","17177186307:1","8863886205:97","90664892257:711","93065179579:555","74714088822:2","50725271998:670","37585496802:0","13993256771:1"],["61135678552:0","27079811650:485","30440004873:0","47388044250:818","49886994865:89","69769323392:114","31169556610:93","44857740961:154","41667692681:173","85177388431:898","38580126308:167","87426940104:971","85245688144:131","59589390804:135","88714538371:857","75067797216:115","84233782137:652","90138176024:818","48470078836:702","78305513836:517"],["79489281223:147","22078750353:130","61192904624:776","28514100647:496","66910188824:641","23864086977:827","43771213019:543","63134809445:78","32271752471:475","30911009089:562","44745138421:82","79704919168:721","51291905173:391","13893533198:716","75694640245:733","80839663176:125","11864800524:719","54316931487:715"]],[["72242317859:8","40769200148:18","64364905616:523","96446874224:150","36706100131:20","65850458365:1","28679519713:56","68169777486:141","30656895840:3","34998388297:12","66234204267:43","12622708152:677","42503225179:3","81412213291:80","38071488199:386","57104980203:110","81961638324:112","37131190640:529","12376875899:97","20269195084:208","53906331565:0","60014414124:2","43421701585:150","77429296126:649","99329677908:35","77230711913:4","82740813928:53","42180001292:356","52492680333:16","55127461169:208","64922375551:522","14391214987:63","19674186298:142","60145863892:336","56502106056:8","52581053625:228","22168249279:6","74498669477:1","53085317868:155","13978239459:17","26555724790:4","41535921000:443","10144845545:58","51581691192:181","61595150156:220","68322943883:26","10172469557:6","99393775332:27","46350641387:449","46978004809:3","11268332267:538","33779056886:10","34588227245:0","92001169137:26","99820248983:6","19757386061:25","75410363918:542","97105269323:22","73332690926:3","64575304231:787"],["99519862341:44","59713228039:389","27069582530:0","25744990133:19","41479742649:347","16974367349:2","45836474989:5","92461674555:760","16686202010:6","58169327186:0","39823657552:101","60273248782:138","33042586694:3","52104033361:9","76633314474:12","15865676266:185","11520028653:318","24505639816:62","91000020149:380","97654158704:34","47737042327:0","76886603298:0","23316599004:134","20934709942:2","24305904244:0","93641923903:482","49565267807:2","30636320906:102","89741774290:292","77491793323:50","36299304216:0","64455109990:593","46990144225:0","12352984396:119","24672737653:162","36141852013:2","27744719476:430","17065467677:0","72590363587:75","98292516134:147"],["15415787030:4","11970896543:3","57240874735:1","34290035383:0","38916016609:7","56716018697:4","14251664916:6","26843310668:6","66687903500:9","70827304299:6","43680414960:2","58076541784:3","13321732732:606","72928747050:4","32023762506:127","63445937371:207","42660806573:116","21641532435:98","88953781062:315","52921534153:0","38278337880:0","28394794493:252","20322770365:1","46053166177:0","60608898143:7","15006704993:3","87442596847:0","9728844824:7","86161709806:3","34423482101:2"],["39587373384:1","39675669161:0","23789243766:375","37570337416:96","43425950826:2","61149626048:232","7916878493:750","59705581845:10","94347370295:272","35065888859:1","22478487695:3","91431367877:0","58758822125:0","87495951319:368","25190567400:0","53042799877:86","95611871736:0","51262870329:782","75171175715:1","48501461434:7","38286046875:6","36296414391:490","83901818882:1","39595019740:10"],["10224216811:337","81721334008:738","51308620713:680","9011814643:790","56293093918:472","37954670426:8","16335650621:421","82728406566:142","24519371869:707","25830421016:657","90323806278:518","58102737393:407","50056658288:76","30650482901:460","38663712472:118","38753928845:715","13724056536:731","27667561250:639","7988569393:729","20157587712:800"],["89595074160:964","36613787484:685","31506381791:526","77544708674:503","72899763561:638","83381721964:720","74889891418:0","20892194215:631","45229085130:592","33691530025:90","22453072587:77","86850999128:928","24505295639:635","86468444933:792","55232307916:752","39013186743:543","12985282656:154","30968562048:129"]],[["25639624774:32","40466193407:119","15555602686:90","89473916021:211","15742917616:458","59468592535:20","9766654742:640","46660270457:556","75551296788:280","42068579222:592","59717825856:124","42892665690:48","11269357175:4","15054642287:15","49476171220:0","39183792513:572","29809762931:27","36490055974:399","46434669969:473","20546395325:13","27343256386:375","41259340069:60","25867509874:13","88606412585:15","31699657447:539","13512455869:7","14853947190:1","26389014372:36","52035743558:19","14852503389:97","44050951531:665","28009690843:251","31989900620:3","60978178885:268","93957701372:277","54201025618:1","9311842820:209","40149204668:17","22345022072:442","16608997507:74","66970159958:0","43937187755:320","16359672989:17","38378621539:33","11225080681:537","39629978746:436","67323408647:82","43893954464:532","59278904772:776","36796227454:189","23383078403:190","93003539183:609","10240165102:20","12578552888:15","19186870177:158","40392722432:753","38549228232:172","96062618173:318","36603710562:15","40168756288:0"],["42918145819:201","79646066317:497","14638486642:2","43060736768:0","14401325398:30","15920476368:3","74903094129:13","72190411582:11","30914892832:350","26717857183:6","77677785721:628","41922369952:129","92728628151:255","10514900187:3","85223746746:32","85801727067:44","64014107326:15","76555812540:75","23198092392:155","32588630630:5","19750994569:411","41756405412:0","13127610863:7","86795105226:705","36458180791:194","39197020674:178","39847321018:265","68121277980:36","75687758758:42","20207699586:148","31875188538:254","66313194692:82","68055246364:27","81919043963:672","97045270366:267","16582341142:171","98010101051:88","89370320495:48","38467560326:95","95528094908:310"],["91623945126:798","70853212728:45","57586840357:94","27197893787:6","32857954852:3","9990264893:10","51007214278:0","79902167808:5","72314319854:2","96705450792:137","76248438658:11","66273431976:0","8587840276:1","16077571279:0","40221554107:615","44307450763:1","39676624427:0","70926262475:0","38595647816:4","42809809166:294","43127840656:2","8019334969:1","97689253833:218","74321478633:583","50676489676:2","40531992500:2","54421510406:0","32405445465:2","38032180131:98","77667731177:0"],["68435725024:103","32822947436:11","75746399077:495","28899428709:4","60759738196:271","41741626920:0","64862911117:6","70044776377:723","92458725312:694","27221837084:9","73459283332:0","92777731629:351","33845677978:0","25758978236:518","35344208626:1","32729662631:0","30846101265:16","21456751113:0","78015119984:0","58839158021:10","96930767417:7","37484858298:337","96153337620:4","75300133453:84"],["89206001004:443","31408474470:626","27367771338:7","52542926018:528","52164785599:772","50835923886:804","63344885972:805","23570935483:760","59736735063:292","90176888760:777","36246478534:485","8137917706:753","35744957615:758","42747644758:438","19263808693:152","32147234792:129","39821813544:820","41491119891:689","63192726682:546","48009607336:670"],["23231968248:96","20491589434:87","20249464748:693","40493569427:807","47009183788:132","30089143795:366","21730179415:149","79872284537:835","60533669713:710","53279828038:586","8047349357:728","24992923723:707","12404039866:545","21478591661:758","12919442742:165","13125873526:638","12347136516:626","37094225488:635"]],[["83533748366:87","93763707034:244","91164114813:180","69623805717:0","72715985816:6","30123216494:10","97223752411:1","95946949121:183","36979512368:0","41397614928:402","99640734787:36","41366085741:196","22285315474:354","98196123149:138","93572869853:224","96784561109:157","64078019860:252","10741127536:0","71537367001:364","32494067367:191","20587572466:183","33346202269:0","91527218309:595","83175508229:209","59744817002:591","99271522474:49","66706820292:417","67086316637:0","81226368612:267","95173023442:7","19144483050:18","71485345886:152","61954387132:48","14834247286:47","20296174409:7","98660387713:95","82219887054:69","51438092347:448","15053708400:118","73601243161:607","70352111470:12","92844331384:539","76392639182:0","94000340181:400","81697570382:190","52647210411:463","68230099385:82","81688943695:77","32044877679:83","46284402001:269","95618921354:413","9454505835:157","90186012463:6","91948479719:142","52810152193:354","91310309598:682","83319166095:0","84332596199:54","94002673306:121","99226709989:19"],["59859831342:6","58133156156:114","93189654326:41","94792929573:29","81192746463:464","92541573902:81","25701548341:205","20555030912:210","96609692508:270","98364223036:4","90040659395:280","85265887353:587","69524118383:14","83137267092:348","96932226031:292","17938131748:1","86738889610:280","9511676755:230","46821736486:14","62102539079:7","66808367522:530","71075430440:0","64572167917:3","62205017178:390","96969435444:83","86268301229:730","74069686522:192","74184811458:374","14147829187:1","88847845485:575","43549084254:34","52284549066:30","94415700295:61","6688935453:24","74848857498:247","55739264543:27","57099806086:667","60983640254:300","84191241161:17","89414119142:26"],["60426662743:21","85568062271:535","31778201803:80","71214762790:5","9921699397:1","76927236276:7","98044916132:2","25354881469:5","84791091881:10","87032509191:8","36562381216:9","88256121496:0","97932610788:0","74523087018:74","99210664208:0","92502929659:0","87442022774:3","86497670736:707","30341963785:2","94098462919:6","90293554703:5","89817531616:21","51301124803:3","58719618500:0","38476050375:86","30309555750:7","68018531756:8","62179847745:0","68777746161:5","69776542811:0"],["81410371227:0","16697890085:0","61672110468:0","41971329217:629","93182172623:572","87838924087:767","82622828386:0","68881065631:0","72753134124:15","71275767934:0","29545648756:245","46328337454:2","96075223178:348","58675820808:90","52908796675:11","83771783849:152","87402109873:79","61464137309:1","20842181791:173","60211534115:0","32813930138:188","84420872824:0","78318706417:28","96854097364:273"],["74020472772:2","86553635566:0","96817116117:268","59458561318:610","43784575024:94","43027193621:77","42817564469:142","55412653927:740","26456227228:597","81153198496:751","43756681347:430","91800986307:100","24644004268:649","83154266577:850","94649419967:333","60797433599:586","81712034797:682","92755633911:610","73293365542:150","85823498328:604"],["32569072466:0","72626020524:120","53482850619:826","48581371621:95","82559396805:112","47284150372:769","91390443984:576","11004116033:79","18069010836:468","34049427213:416","47554590084:855","81869739606:822","62440931102:575","50177246329:784","82793737984:697","82497277713:794","61168445437:131","23925572432:126"]],[["71421736061:86","78223679478:0","84360277846:1","85388409282:11","26254904550:19","62296335990:3","20511654579:418","95270452234:59","7619433514:500","17105072294:23","71408673337:269","83982578847:418","63709567251:141","20410116567:72","10211558660:7","40829961069:750","23840795070:0","40434978967:428","11594144638:13","23040538047:0","23133176232:13","23894323127:469","26062880520:48","83864110394:0","17742075996:325","27024229344:30","58493395100:54","86042321433:611","74408181554:551","44599463762:43","34123108750:511","88252469880:828","83421893330:26","11087275492:388","9236542796:0","85345864050:670","14963681419:433","33765918484:599","86285085113:10","90387709549:668","59709892311:570","30244601285:79","76916182619:0","42116890510:278","83517034659:14","20803908718:624","39481182616:550","58471799619:0","8611978371:31","15681509236:291","86426129758:402","33367045314:20","11650382082:7","15963505875:59","84356592691:0","76238810198:9","9808296944:25","83140894058:23","74171239692:13","85592340337:1"],["28970211461:13","46666576831:52","69934141146:158","27140478973:21","7336717600:661","62005838985:0","45482650483:49","44803689666:218","97257220894:92","32442091024:29","26255413184:25","84059467201:0","49448012444:210","27456780283:19","31717681549:589","85342488577:740","58464918394:36","83934342106:19","41915490580:89","32635858995:56","90420149164:781","45214189126:818","28379417971:108","64842878380:47","75349579310:18","43131714142:89","79958229961:13","9965019187:2","13292089616:215","11520816325:0","50519807075:41","14556096096:263","64067858904:1","68939553349:4","69164189814:173","36883651725:0","60425502057:30","28250008235:0","49705159255:5","30397755522:0"],["66140244208:506","22300161361:5","61273097636:1","20404205360:8","52955869600:0","63895177861:116","33998070559:6","40176536353:0","27154629520:3","8329000778:0","35878632155:0","22196373018:6","7253239723:348","68330535191:10","73580844867:0","19876502891:12","83344137915:0","85264083512:54","35714064773:11","85727203315:9","36078045190:1","49489249187:5","18847232309:8","84184331502:1","32881707907:0","83830997013:243","45218973507:1","9053526293:8","32246299091:2","71100209232:10"],["41666146489:7","16403267656:782","34167162137:603","6979365333:105","13243228627:671","44704158813:139","50847463817:0","84175779917:787","77252777577:2","17044674471:432","80234584539:771","50680681843:651","59708023814:0","42407287185:542","13770080998:1","50597282496:416","83125216125:524","12921013139:4","40476789605:0","48649427902:7","56851821580:8","73244229479:4","87416876769:0","11762432725:0"],["73050986682:455","12082975434:656","75206409329:788","13129525167:130","84459277916:850","18157899447:773","7729849037:633","40294017078:907","57158041530:733","35007341415:480","21230707490:108","84708278374:129","27263960768:541","29818542455:547","84760727047:574","27658229429:757","28320756789:670","42971467207:757","84927267856:958","32620317997:789"],["41175586254:152","28349860882:121","88773549846:671","83352247609:799","81697474161:757","32855969686:785","7480036589:607","23787339521:800","49802285351:481","31236556944:332","86388623553:496","53240573352:458","26118001390:684","46910236207:144","10162800395:845","62777275172:0","8182488020:147","24107902633:440"]],[["77646022910:19","7034263270:322","16241730607:8","94954147747:411","18432809362:3","72661418220:128","97334433435:84","96173959709:62","43057242700:285","31531131605:20","79833630522:286","40142243273:192","17913813360:0","80425090392:384","47695533720:50","98700833013:57","99506102657:52","79123146224:11","58521029690:93","98505044356:127","16816633656:12","53502793231:1","78786051453:8","59337848076:0","63512048926:16","51464742353:53","72568369930:198","58477143897:235","99965284357:2","25899962273:9","18538895500:374","70720983855:761","75585124168:376","52655694337:0","67795285414:53","50543075182:109","67639053124:376","69996618880:10","72039345031:587","71914453652:0","39596012176:0","82302590846:412","94767006033:491","81948585306:12","72877478138:246","71853528355:1","74299125275:607","14382215964:7","73800265610:128","37305320877:16","28844687230:621","71316710062:258","48879031367:78","97825970790:124","39540131665:28","53179947481:687","78223675741:264","30745064614:187","60452226960:218","93082922193:330"],["12437102061:65","64081727458:106","40098969678:13","62162589798:649","97489525215:106","81498237654:137","52057503258:55","22950182562:640","74306194552:2","55603303704:198","61861156105:0","85262353449:435","89991533944:187","60378358990:2","78523772151:213","16468233798:386","85712126760:650","89355252255:350","98760048074:77","89193233407:484","91819169400:829","77974327250:71","64746267597:16","71992422225:34","33705696989:52","76522361223:194","53800138317:110","12807393762:1","97167627529:268","95211506161:368","79193371396:2","91999030179:786","53651687185:778","94909157776:171","32330405646:0","28175999552:796","79063072942:1","89288438451:633","16650357007:8","94199242710:382"],["35595312813:0","54133747481:0","40707983772:221","71986155105:123","66599917211:2","29985114201:0","59230881048:3","58992988824:11","72298094298:1","55534026774:0","97759305400:3","96267648181:2","94894165339:0","52182783009:0","14772650343:79","95705112211:7","26149864042:0","50822660936:0","98227228364:21","61831959915:1","45236796445:2","84852550111:0","57149655960:2","33149687010:2","60071435875:2","39154968724:4","84173947382:625","63248736589:0","64823857287:4","59632363047:466"],["99985952629:0","74204451082:0","14559413199:80","85259395407:0","71631793455:708","96478300184:0","77006343816:91","79920493912:0","99425777737:10","78043976352:8","17961610632:0","64290435902:1","79522952405:118","59857045061:77","73533846890:1","37987675792:6","83259049359:429","96499310603:158","82441054555:533","92591681645:711","76375858730:141","34831570713:0","87541806930:105","57451533516:0"],["97662123321:186","60901015076:455","40306599848:796","18161651685:579","59718361630:619","75021599957:484","37958268260:634","56138613776:905","64397431261:804","35222556648:644","69318008896:761","77516257114:772","23705557684:129","77955496651:612","78543734262:633","83266367661:126","63727232614:792","10789567582:707","21627780232:764","73408928037:828"],["15539098507:159","52324647139:598","78327906513:822","45088552023:783","78082442538:731","72176330158:732","69388181779:745","41759275865:861","91879069260:771","22252863980:479","8750272594:794","74878352924:766","40975582887:680","37826273167:118","40720659578:110","63498090165:748","13221285740:451","16301213589:595"]]],[[["94905276912:100","2266367897:25","95141454932:468","99090687664:65","97361912592:62","92489532278:733","99371831566:56","2493656361:45","93291522408:601","98733277994:86","98310548168:168","63035822473:320","94241357728:460","97096803008:6","97198174622:233","99387572415:49","92332855044:539","96428157096:317","77302054071:159","98086244222:75","2743575916:153","97038586532:21","73847670290:468","80155626436:204","73231945453:126","93401847097:302","96388755439:274","98513559707:124","98869392613:59","92510613610:211","81888749513:904","99397569881:26","2586300942:306","96873183742:264","99883628268:4","2083058505:27","97022828254:155","88518709639:82","91515142042:395","95548540122:326","96089671672:296","99790590856:20","99312401034:48","2727799254:353","68937086986:76","92343235299:107","4872801388:592","6424969162:68","6259044236:21","99744935130:15","76693241649:6","94315819547:540","87127752881:617","78615582008:250","93412934850:224","87870348879:487","98690170655:38","96142369191:225","99017789964:80","98555991433:98"],["97064074344:221","93219704937:16","4591234181:133","97674307085:58","89274726204:291","1052085159:498","5298245766:526","99017577012:86","97659861189:183","97975665814:186","59044045989:683","96371583490:247","97556489638:135","95783599155:400","99485638091:31","27524164172:183","2313309617:599","98720304437:105","97288576747:4","97050706405:92","45051631721:203","99799574188:0","63881409017:672","74198839358:72","851877276:707","98765263551:68","94941567950:344","7156837:569","2720467166:595","95538746859:169","99936389891:0","96018810387:248","93664154196:526","93796042779:303","99392399177:48","1495653637:71","6247090325:363","92903548710:371","97289787821:200","1659562535:46"],["217684516:426","932072334:652","5825143149:33","92014616322:5","91889833366:400","95267495026:5","94672449162:478","6722871607:10","93121295436:575","91854949003:213","764275106:1","6287751702:0","79172169269:680","857501457:491","2362449390:313","81399629925:0","93269846256:0","60524589027:475","96246663177:354","98888681698:31","58377441062:1","94083494307:565","2793986919:2","5653632068:778","94093586185:333","1080222294:0","93393629547:412","95538369126:1","95322992793:433","95063933445:218"],["3912917295:742","93538707056:511","99242771106:77","40268320353:428","5141903376:0","72236360:0","5845844312:0","83925390743:3","27729840487:3","47550364320:448","6931153008:0","6799845717:5","40710016691:2","4936747649:174","97938754295:206","68741510597:6","3833953195:5","93465016399:606","977102481:3","82598037:0","400482525:8","6922988608:597","3956866405:399","5208689631:7"],["32844186934:0","3915504849:101","87984831217:806","94261117175:559","7237362903:690","4379515984:539","14390817517:833","4418508091:836","73262595540:669","6581735941:746","76049990659:752","5619004077:600","35797079193:612","86802196934:747","4510472319:732","5164047292:862","3727794158:874","37003711499:734","2043857425:755","1165889555:132"],["5908241076:737","98036716008:5","73275420438:911","86216929029:703","3527464813:767","59233404238:754","2404716774:841","39260125084:802","5143465329:78","2615209477:124","3315034955:692","3508171050:906","4788790185:726","7397299728:781","3680143440:842","84617190319:901","2263297008:817","74656972672:756"]],[["67670241813:353","59014650634:373","99788510790:4","9135368608:403","93886238121:240","84137484831:184","93490308079:361","85948051537:353","99274060130:38","65442283986:451","92759144314:349","98835575990:98","43729365878:302","92998720061:332","99804378199:2","94725869066:54","99425985495:39","95913963398:384","98675364624:48","13329890757:604","57004285337:166","36610285814:13","93233613314:533","94790577826:135","30883289110:175","54816308963:767","99873180400:3","86571409850:219","38346435807:17","62055490423:553","94049066984:213","99214191820:73","95731520107:87","81291586029:553","99469813267:15","62593019037:349","86297524796:449","92318084929:67","90819648046:953","96714755685:186","91817681664:278","98617554460:99","35141066095:366","97040647801:145","30574054942:507","93905829849:530","90446061110:49","95400080260:361","98225048011:105","93518540493:306","20357917762:7","93211882697:524","97678803310:32","32776122177:182","18336918030:301","15357950243:525","33365379800:398","89932610783:717","97365771612:60","98733367115:97"],["96571788954:312","93309598993:174","95824265221:221","41378798714:496","26760525265:378","23418662979:173","99035895587:46","98108484931:153","97365794661:185","35607753775:331","95900864672:227","43382028371:694","49517667750:578","91040744106:599","98964263676:41","51052065875:75","98938869534:93","15781882980:10","35945615752:15","43967394122:96","10089926234:640","35882535157:25","99567739255:8","50922371383:81","95457877840:23","44206666020:168","40561861240:120","28831874433:96","89832889119:278","98661926384:134","69537737719:55","71835354810:672","92957716498:451","39999151029:428","65060346739:106","49145244104:444","93127496159:688","52983158821:74","99001412385:46","91201591249:613"],["6726946370:241","98876166478:103","29126403616:7","49282869002:22","20460520882:291","29901360221:616","93308575851:584","42144252441:61","97831389900:29","92275725299:282","12957800010:446","44945206826:2","8108192083:532","16623358386:215","91261072636:775","21887992717:415","67768859082:8","40649261917:0","25886599978:2","51441388391:838","91448468916:250","97508677134:204","56062934476:281","6772300190:375","92999301352:353","10288449612:6","44886224995:2","35591226258:5","17708510892:0","91951409991:497"],["64090937748:6","8780605679:6","91552458279:818","22288847737:620","66466009941:7","63863502210:8","39951406226:9","68516893612:633","42799313418:264","59006064254:2","49876035428:667","37697657910:7","66701859150:0","91158649288:307","21761757194:167","32456186907:466","35131570451:0","54383810328:4","53223058820:1","17718675457:9","47060029982:0","48050941492:2","50800173020:1","70168205043:3"],["88310291470:7","48334732984:11","47523499116:5","79299315510:615","54751055848:688","90359376151:854","30401854431:619","46504956143:558","87250041379:789","30910711766:772","62036305045:3","90926231842:741","45222097874:613","25228376241:555","29022992750:831","66042485652:131","44999467260:837","69708142714:869","58857693535:752","27746765644:792"],["63536656211:813","88780987663:699","20414769203:831","92757600340:732","91831189174:780","90471941216:714","52851907429:781","53749155413:864","18825069526:813","83248262413:1010","16991070520:866","91719250301:837","75068800993:673","53365243363:824","21847996343:675","90901301825:910","59741681254:639","43477060336:762"]],[["49666327307:396","98326689320:40","36791103463:503","99319381525:61","93807044673:431","42446970325:318","98224977028:156","99689240049:8","92648158417:446","99343089571:37","89805234378:848","98373248305:68","56334505815:18","42309470361:340","99202104445:28","17045847741:497","93544202988:630","95169381660:320","71153002338:587","92752837496:477","93780381070:367","56146108272:27","89985091272:749","93432958166:437","89750347627:328","53189296005:233","42087585031:751","85172386407:672","25287887420:122","47039960426:18","43364300816:267","97052177481:57","94435339422:373","95248882388:252","42253810728:12","96647033501:330","80934080196:372","93544043846:370","46544925746:786","94381097756:366","59088396328:514","81914680647:498","96695903889:29","39355043228:468","89429106973:987","31935961758:432","18542233972:448","65070432472:292","99873745739:3","99264270733:2","62377540453:459","86029253705:600","96309735300:255","94313448839:369","35342769441:375","56909895257:119","59388202696:266","87628156326:494","98117592478:83","78868244505:13"],["99808066612:8","94863361296:443","91683740770:713","67336996732:385","93669657095:181","94148381555:534","91174861399:51","93482800998:62","95164213281:215","95367263280:247","88227354126:845","38921761626:509","88519839452:294","17157071836:162","59784784196:131","98270473137:80","79987531169:69","98580605634:133","80760189481:337","63119365960:4","67928638307:255","82010502730:386","7139736262:84","82115458659:261","98887657437:6","71546672832:121","61551043741:335","94003770509:303","17115109494:658","60170554839:169","41393618729:346","33896810584:161","99467843751:19","94384228168:537","93460429782:245","94623214692:234","59477381572:525","94973822724:137","44883588304:28","99013331505:4"],["40863030471:203","93340888895:431","85866657289:11","93456776420:584","50035654591:2","95015777596:313","32037833630:0","67139850781:10","60571692537:513","46245060353:302","44377470599:2","74324040332:13","91878737236:524","97354925381:8","66063855483:478","92658442027:708","92575786932:691","94923432338:470","95685480774:340","83180129559:1","97773023340:204","45875906519:188","22883501746:683","13741958180:6","20807771463:5","9556421164:309","46044293039:524","68529221323:0","57634522224:130","54439001125:582"],["92154145985:563","10073576240:5","92342453898:816","70703014689:1","65346116814:810","22578921893:0","89661813453:979","54242637464:607","90280695856:738","92201375980:840","96554868284:343","19660328059:0","76798159259:0","94974749247:484","42568398599:2","35975192304:701","96396396371:270","18847447918:8","89167877764:765","97218508991:264","45742564662:4","65712093423:0","94790018361:295","66630364470:322"],["72603592301:4","61727793038:0","91819914773:908","83994385093:0","12898553555:604","88674753242:952","50359440775:89","76730729988:433","90904943558:3","44435046700:735","69822040834:881","32373185294:744","83537454090:905","95729432083:241","26546903624:644","54426585548:817","14170077157:755","78441752854:759","79268824298:699","62562834727:727"],["9869835715:743","13407420392:581","45206331677:782","76380875487:119","41806421951:839","20686627718:583","87953745853:731","74775377522:765","54053062253:692","87891614807:944","35875361812:893","68436345811:852","88938265741:1004","47196864132:603","87206978251:896","87539949519:798","79743868098:637","27605816154:772"]],[["37559155916:477","97343897015:69","51592053726:83","66839833816:818","95938532848:140","59507973542:17","31519736488:462","94015938871:87","87225171647:158","73914980156:204","83181416356:271","50398059246:624","95307653273:84","19587892794:562","15055895286:208","56898000398:822","95305801983:47","93690659406:521","97943915665:104","89582417627:516","92830254988:227","80544238618:413","92916283482:116","98469926832:45","92897717317:86","98581166531:129","76592682591:115","76380129038:76","37762362907:108","89814150672:421","94896894181:417","63396100793:341","92408061050:76","94858154611:381","92659146298:345","97339442493:0","91731279471:579","90071201943:491","97160591248:82","95724734363:172","92490924650:571","91955860683:601","91257030906:690","92873678337:491","93850983577:494","81096229918:456","64012896839:20","34313193069:76","56901873143:703","76697665119:461","84467848354:14","51600301946:548","35723551189:596","94921733001:23","97661028211:177","91008964641:5","85410789629:356","97184840118:280","17997105313:48","96595924956:9"],["95922785872:354","96237263309:350","98060708822:164","37364323949:187","95932905835:220","93304614957:308","86666183293:355","41515239228:106","93616109996:461","89618551714:588","86938593930:272","99695015121:13","95694086804:335","90866232211:839","60745460339:736","79652410533:123","88624569101:272","91492427074:468","90774835904:761","39404318787:100","55011768911:244","84378473346:371","96528182009:183","98939705262:28","95395328294:296","97733820680:98","96192048970:325","31297439670:429","26053237752:238","79862100258:58","47738177177:210","40608184533:105","89408587488:211","84204867914:32","80688420107:297","69033608574:37","97276406285:264","53929257321:383","98162741094:143","97769381262:108"],["79873361948:2","87660205198:0","93099317710:0","88998877995:395","83631685172:0","64334447366:749","81569689023:1","94370336234:7","28514147869:876","20293231530:220","34526992079:426","92376868688:0","92363637691:758","21885428933:694","95866897437:184","45964236654:595","80776621021:0","94632424898:302","89340090561:511","96989356287:251","90509990424:427","95231797148:295","82088123114:6","85506918423:310","35302833154:222","46704607475:9","95198111778:379","93746737181:471","96686627830:96","93648838281:221"],["97015850402:201","61683358553:835","47144598189:4","84847629346:0","54097518173:10","19588742377:0","76902431841:780","22014771027:6","44377005817:0","90637622224:1043","83377770426:134","86983539093:0","79743040861:116","80583241731:824","43086020469:154","64498966330:3","87112259679:3","80785484857:18","81771224360:3","88661448848:650","35120014385:0","44962515124:18","97909018078:193","90909653173:10"],["87528819393:791","38153519844:3","78212360434:726","27549607463:731","57029312281:796","63076923498:917","91612074464:893","91546621272:951","88682653188:579","84318762246:909","91210225443:906","90694900704:900","83276515804:772","17329321417:762","90805228074:835","79985691013:741","90431406075:722","83720031850:772","48916346839:744","91071022446:1008"],["89381147797:764","85303173447:897","20833643231:4","60797959739:908","89148391343:856","88161348521:947","80610314151:706","86991449476:94","52279836333:792","89600559783:619","88755252452:687","87839881798:780","79176845632:708","60280594391:789","90500015165:720","88256213339:851","67177683234:902","72748291881:566"]],[["88588654912:5","14100003599:796","67720848638:171","94072445520:418","75066931971:828","97954630691:122","92866795186:33","97791342010:198","98093109000:150","98291099636:29","98210475079:138","91687534727:558","93577472805:52","78696330146:530","13641354930:349","69533622301:246","98827353031:100","99963039677:0","92773385202:469","98627329362:56","94380701509:342","90754407729:311","82848569444:519","82510784556:401","99148791677:16","80306174142:331","65161012004:76","12672389988:427","12024409975:449","85984969147:456","94844463135:298","90843293433:680","99000463952:67","14517032389:32","94572508896:391","11789713232:435","68044816982:20","90568171336:28","97604661386:169","99075602928:33","91320246574:886","8844539115:190","84705317053:469","82689042807:315","91832795029:844","90486825547:358","92762531916:156","94073349493:277","70029788418:25","8053425642:539","96749314423:110","70447496244:413","98685607830:34","12737983030:43","89984767698:513","11532522099:23","14083720572:5","83226331957:562","94608511877:507","91162451884:663"],["67287650241:45","94962126003:466","94290771706:331","97040459571:245","93535578020:217","76967534677:104","87687687862:887","92894347855:697","8777156025:17","82653535041:179","57085661391:17","71487056818:141","67326513717:240","63442880818:184","89617265626:517","92682186958:683","92879622809:214","71857855871:8","98506930152:148","74037146262:780","97626341126:200","86428673088:612","94835676842:461","89260337525:590","98428919608:22","97765464510:64","92080291002:362","88769045781:746","96259174161:134","98585128124:116","73038628210:291","90756076432:817","96362768885:171","91848165284:652","84507585335:314","96164068192:203","96316906880:315","58490984773:132","93755023200:3","99454927384:23"],["66190506840:0","90142412180:751","97902848517:5","93268131162:611","82739288366:278","97663858138:4","11574917626:7","63801848680:16","57168243397:0","9794246136:460","86921544995:0","72965139998:0","63474756868:540","12620273864:8","94666334204:266","68085608465:9","12558735382:222","59377198162:0","82999155708:817","94703306531:435","95626729436:251","82935120358:0","9578914371:7","71993611407:94","65849590154:5","13679365574:1","95325643079:391","92735375551:630","70034946628:718","82792293835:714"],["12442547054:0","63887842190:295","91455155574:817","12634689846:0","64190849165:792","91083066728:685","75265151861:371","93071587659:707","91355553801:990","91774262481:887","11626244404:4","93169729327:247","10817070631:6","59195618917:8","57760826504:734","90492840421:861","7320099433:0","93646731618:465","11558666084:6","10701382377:534","12854555877:808","89181360300:125","11074996060:0","89740508800:0"],["11504861208:6","96840390202:8","12057144262:184","89947935038:191","90552168383:890","91212967691:937","7601246698:758","57695312888:781","91965558832:881","65579778696:868","91435466504:829","66622151658:808","78182772012:770","12280182975:730","89982443301:951","58161070297:859","9078511904:803","57620922360:5","89166235605:985","10963422016:1"],["90793970380:830","86489716027:714","89624438818:984","82019932962:862","85574715898:686","10226663895:731","14523136646:804","11005807897:399","89149390083:925","90967388200:958","13455687786:112","14341688005:781","71036035996:618","87345458402:721","14660569570:844","90395294287:797","91005491610:731","60921114322:870"]],[["95187655171:203","96205679424:43","96106094889:359","87934312452:26","93564424471:516","93027900521:5","95788933569:140","77743464231:706","78376905686:486","91422784321:98","87580343977:108","88411535315:667","77058819979:641","74656645896:311","97304780964:67","92128927596:680","63634991792:498","96315226539:105","60531361652:94","75790255558:471","36238764686:717","31040611177:2","84312283981:434","78044060123:432","93620734194:510","26100481072:595","71580160734:407","58835199171:154","91188802228:732","91355288177:263","99254521515:48","90061682488:526","87079514598:492","97418202118:134","76534225085:56","48648963722:87","91312691730:3","9386147795:115","98815731151:47","93106933399:668","27992550957:455","59982080953:725","61374282320:86","49695922753:227","80566196754:364","91935662294:451","93454158736:636","87209546690:11","12062605154:77","32315667649:472","57641037572:235","78606467955:454","44598625132:317","91080062712:398","24708840546:546","89974452863:291","95191811413:253","94710823416:392","81723993710:45","24971556728:236"],["88475270470:245","99283338064:73","84241709189:371","59520121537:271","36806119015:40","94384897392:518","85935480527:353","90457603324:927","91667775175:825","99947571754:2","94154542078:499","92970360531:553","98668116615:95","85358153610:413","91663943855:739","85534355406:47","98941677522:6","93068816942:64","92208816623:755","92811858078:515","94161652571:497","92662257513:505","96549411452:286","97002300083:138","89636851287:815","94961203821:63","83050525414:886","84622509652:467","90539927265:285","88855257711:634","61244818066:356","84868479492:797","96612340788:5","25426889947:7","92427061691:578","36248243158:303","16487178702:687","96197070799:155","66266190441:462","78216585891:324"],["87437463158:1","90603540149:0","79953660444:1","68580676508:0","90683322483:266","90365161495:555","89879410650:567","86393624249:8","70658664977:1","93669209801:430","88991205475:483","94241241291:461","86308176628:1","30151416156:10","90161788304:7","72849688050:4","21478288219:0","96826654774:8","94898131808:284","82841897444:8","87990118520:1","84456095662:786","89624526575:569","98944498960:59","85572505344:99","48535380871:51","94287491432:256","59543144093:112","95863545396:373","83323691704:160"],["24495956227:563","42837846398:10","89652897954:495","97460329899:258","89266070647:0","93948890670:595","92273160121:807","45452457414:4","41079818661:0","17032321210:343","68048143257:1","96962470436:0","64321548763:2","21235385789:455","88338386373:539","64222875326:830","60546965722:0","77410728282:0","28775010697:1","93232292961:677","12119969155:569","54709802531:1","76314324591:2","86671913132:397"],["71135773887:6","52521610336:0","26364994995:11","48604261777:852","71624199011:4","69616185946:732","91645514054:766","90310717499:91","88511737059:634","64573402499:243","87796969503:1014","23052035223:611","91681823597:716","83619123323:120","90487869084:809","64432117482:625","27298142462:776","91292258006:885","9425650575:769","88940459680:979"],["85435179584:761","90839828784:964","76532144118:849","90028339884:871","89395960098:775","87453291624:819","87255323744:868","78081639963:855","70975563197:7","91803113582:834","87077558831:780","90116300454:845","89413654803:899","86516413997:915","90992782070:880","87540611585:468","88820004966:741","89492111781:866"]],[["95788651916:63","67576476091:7","20926527549:35","61068411176:178","82881527436:214","96456570949:97","62119573445:298","92360333710:24","99892603265:5","99933383902:6","9937704244:317","18289970447:565","97168914069:35","96561305712:284","99394756481:17","99484748599:15","99178224468:73","99610900611:19","99818103314:15","97590755905:43","98146186332:121","96047566893:238","99033834574:83","99265120541:40","98790821316:105","98310857660:22","76402722424:45","98906945477:103","96641854227:157","95453832421:195","8345867722:2","90826150417:279","96236264531:329","79675989733:444","99303345984:14","98861440803:100","96187010500:276","98900130490:14","24786347738:493","40626531093:309","72091923319:664","92739353848:330","96426663205:96","97711149078:113","96555269883:56","21326254088:508","96859079427:113","97779881242:141","96183979719:175","95874180649:211","93318875639:406","99550599210:2","99755332821:23","73111603888:184","94144800136:224","95777630829:103","99546266245:25","97413203053:17","97029082532:104","95965152213:97"],["31962361328:6","16787380380:294","96697496930:253","95886339462:290","98617972867:101","62207787820:41","94535123091:353","93146869135:260","30012648647:81","60843096532:723","93762873327:288","94004090950:266","16105062402:522","82414089197:69","22243635483:56","27938606890:546","14540393934:28","67070555560:18","73605063563:530","98046883254:70","96080749915:188","94801284764:307","97626420562:117","93314856199:603","96235961787:234","15338285187:764","96100101471:207","98450605509:2","28809839521:135","95668955476:347","88976931931:201","92876973410:524","88565345194:643","97040612043:82","99431658931:26","97268973955:161","95141027028:204","61191123829:353","8483784890:569","94983789076:173"],["51452838960:540","8108710015:1","89073683223:481","20164947033:309","33869506175:467","50579255392:830","92978879586:325","97602346038:73","50858647827:3","69201643838:358","25160073941:671","93303621374:516","90806987270:985","66033576846:671","75231231437:554","26914079629:118","92237507194:795","97002007472:38","96752393229:241","64170377846:1","96644075288:124","93139096833:623","89210350292:1","89505927647:611","59223833101:0","95772843870:142","53980354499:7","54070976068:7","94857707700:289","90728665842:0"],["31888067575:835","73310427243:833","97635622731:180","52891538634:2","38601298592:8","23776715281:720","24130675548:3","60059319660:608","20432377971:833","18642523431:8","28720992595:287","99566319605:0","34456317412:0","80167644407:397","43272753706:2","96169390923:257","87864878032:1","28483858831:165","96506112982:255","80380860584:792","94533505451:2","38583374545:0","53298750842:1","46312618218:80"],["61182214528:0","58568494868:653","45661930254:1","59575584651:860","63022872363:847","67958086404:558","60585719312:810","84197460402:644","57087384777:145","66741675368:814","24197734658:767","35431956563:788","9433671772:3","60442113006:7","23034257062:849","48076611131:847","44062465729:846","93573404406:583","32821406390:683","95702419732:0"],["46961502585:770","66153007713:706","85188638797:826","90445403394:936","91340854758:850","78353691646:784","34698175257:525","49701280205:777","87336505559:876","68567218968:926","80147260854:881","25995287259:705","46860304744:686","74519948673:522","31521953867:610","33771045849:787","48711915559:764","53972550199:619"]],[["96661993421:60","9180040777:348","87132053368:236","29532597803:354","92385327291:96","66267543312:39","52954417274:5","96841152557:100","99496851165:26","99747045600:20","96009545577:281","23152601834:120","92310598134:625","22502960660:147","15238357517:428","99905136812:3","52756919575:241","78877710158:397","89179210200:35","69563991464:523","98013199526:32","52309433590:371","89488810924:238","98241402914:134","96751769777:314","12282942771:321","94110102690:408","99586024488:30","99171196068:83","67004790511:342","90364572197:556","99320756991:48","21307662643:373","97620817285:231","95705674770:411","94241462448:258","96592620081:46","98382287053:42","92363767895:409","73195626371:289","72830453260:275","99728137764:17","96006320643:375","99763309785:21","98857976761:75","98237172585:64","97652717787:170","79757031454:467","91110822095:892","98398226223:104","96239133810:204","79287396344:164","95543915492:399","95667608034:191","98359494044:33","93588084669:418","91362819586:596","94249095232:10","96936564944:82","79242355263:280"],["87072167874:880","99888739231:10","17032604706:9","76472340019:480","90471979656:384","99915637824:6","44630585509:4","93509003650:438","27550004608:720","12494912007:224","53165938271:615","92535724805:443","99293942859:5","50748684471:128","99893201481:8","95840534020:135","94977224099:294","97017290432:277","9768081662:422","97411446562:143","99927260132:2","97030735592:193","91658451116:243","36521974906:303","98668402876:126","94959932078:361","99917714385:5","98368541219:157","90728851724:381","33221737401:217","16583420514:111","77621263419:403","20796237917:16","42104877288:573","98654609616:90","92409846137:128","98870576819:57","20760669121:217","16070067954:20","96177067202:198"],["95927150571:0","49096022164:744","61283746422:0","96523447112:11","90405359440:0","98665648136:5","69717561440:1","12400500340:494","48525655777:274","70836691575:1","75846777325:1","28568418951:4","94545373129:290","9070917948:252","24448713038:259","26874529390:484","37607264946:409","19549100490:97","33994869852:671","98442245826:91","95476674026:200","90624417577:530","92908928667:404","64673340946:3","24328641548:300","29499342854:17","47460839203:4","35622550830:6","94038852704:248","10284523756:453"],["97444374884:250","96947030904:286","91606436408:867","64028765981:15","25871064264:732","37827647723:187","53742856700:6","29423797635:6","10165877225:100","86606611101:2","16952384989:0","70959170671:381","11893666355:7","76033197582:0","62143702080:389","29079428959:331","36202018447:6","28608313881:6","88153937181:555","68117795736:686","94142453545:568","59202526052:105","8583437966:2","42229774326:0"],["46317717300:0","17411036571:123","91250176560:912","92303873504:612","36967688240:1","82504091110:760","45306231759:770","17440020036:133","57861547067:542","74801002597:932","87974464037:752","16488381175:190","90637465311:895","22672999193:767","38858605820:715","91625735021:815","17196280210:657","61769019401:0","49616103427:2","77050585064:839"],["90336475281:927","91164041234:779","33751775309:663","17646346779:767","55382232583:0","89768465532:876","47098898416:841","45634419172:824","71133035884:759","42616322672:796","72196537259:767","70972760260:588","35732301655:766","91170581581:901","59935602759:761","15822245236:739","90134209945:860","22969913147:766"]],[["49172995527:769","99708689556:1","99660209202:9","68530737844:13","99711972348:14","96758349922:251","99404427054:10","99199480429:24","99380860870:24","94239589608:35","81800883783:29","92852671564:527","97595740506:174","85858472670:355","94098285846:97","98502330210:59","94220114386:289","97509155885:176","99975145761:1","93377209898:652","99685119187:26","97296523507:261","99309380066:16","92745594841:416","92143641591:242","96562740203:272","92186231245:587","99722371946:13","94322707748:402","99652606664:5","91662757182:81","78933079042:82","79595664710:275","92371681457:683","99855233992:8","56548245734:462","99634719979:13","99209322289:48","93029803222:525","95026011088:381","99290320838:68","97117663815:13","96992556153:164","73120194529:13","25774375347:737","91310228173:188","94453191391:224","95019389072:34","99341488643:16","93829551793:334","92398449024:676","99513072010:10","98052711663:42","99228135089:49","94017282792:475","48027485791:330","26249570213:495","99738020426:1","96789176501:214","98114047418:168"],["90228618077:549","97245719434:223","93809604157:395","77092695054:68","93891496406:61","89605604343:270","97879510195:97","17239345155:664","93338278566:577","99405794394:16","85785517972:275","96800776095:121","69020350542:49","92056699129:131","95961065286:210","8541558973:36","92348633313:217","92617981661:597","95940586384:388","98805250803:112","96003046046:150","91404889720:146","96654618704:284","86559980795:24","99201102318:47","91933286145:559","98784861800:6","93320236447:275","92452869703:718","96959614011:210","93675742504:427","89264116461:191","92870811146:527","99247190713:2","93539084489:359","76284694028:167","90390399485:607","63507386823:572","97835593178:31","93436347975:565"],["90042555455:71","25173877461:228","97366759195:160","96371589160:329","89872582963:473","97070393059:250","94538404011:199","94175359553:3","92800271875:1","17994604328:6","39763513320:519","92604976223:758","95136113644:393","98222857646:81","97093561280:287","91615439588:453","92076400802:155","97252379733:266","95387954767:389","97292633478:248","80228784547:0","67615935424:4","94610167700:304","67765066002:509","58252494225:94","93713410873:0","90425735890:710","95591549797:372","45049860130:200","77339054304:264"],["89988709512:5","88948834188:1048","96839393013:1","76846683314:5","20543356525:0","18438749967:4","92552517323:1","67947560279:774","64068111781:167","57885787334:940","91913604588:770","75480045395:895","33608518084:0","93965544659:593","91193266880:751","55739983893:47","88757562448:880","94662132515:516","91655047580:929","57216741747:138","57015189973:812","57424128034:655","91102866126:3","90900369299:2"],["73115580601:1","95900000065:337","97223845132:0","53196604886:769","86520336075:789","89697748721:896","54683598823:242","30909606717:604","79540023694:730","53338386475:834","90278350324:1017","90423133653:900","26440993997:736","90476535438:1063","82174250678:718","89136277014:790","90785950691:101","89603587564:727","91427212569:775","85010347474:784"],["92582916105:778","33518088290:818","84615850416:528","91140882221:3","80084949604:702","90587233707:944","28356107832:633","37318059377:886","91243359395:792","89072908191:894","34235290864:112","80406513809:876","88076179287:877","89260254199:867","87727190184:815","92094830766:853","90961420621:946","42358761849:744"]],[["39532717737:720","83237039744:271","85968524255:189","61285612890:88","60888469429:393","96262954185:359","85259810320:720","94942719847:344","50325339015:126","53690321320:48","93659157026:492","97629183782:164","92462625112:355","40446969996:203","93815973455:522","78305587022:221","85400162607:54","16995048262:528","97645768276:127","13876730751:540","85100592580:7","14385898346:50","31755300499:126","99953401328:0","83465117107:10","50898473209:458","92146759831:138","98099375752:164","43414444898:727","97050327940:65","85028176693:123","92469441859:374","92649207430:695","42719951816:229","92437362394:171","98550595632:64","98889675036:37","10017309392:813","94905006673:3","19777165012:660","74109450186:259","65672264259:16","94276814546:370","84623742779:31","98779583299:26","98388712446:88","97048637308:124","85616142088:694","83697145308:16","44073590721:421","86182513696:25","97026065613:53","95952453083:46","94759345823:26","36991243211:491","87423849901:306","95979273736:339","98568188579:77","10633208149:52","84980322828:282"],["97184767009:136","93347187828:649","96358181855:187","53459505925:277","26733550609:113","96856409019:48","95416250416:326","33122847350:230","83891753030:828","91845785953:817","95446792599:365","34937652380:8","65485984211:820","97795460165:45","46141713614:600","96934588274:126","98321708754:143","59295257101:469","37609022135:454","39923299453:251","44199636278:29","83861466279:817","99437744374:19","98486011315:65","75037516412:887","32544294381:82","10613534971:255","95648047005:261","11079241644:813","85540059517:326","11645509834:511","99189860310:59","92426420306:191","92765576611:123","68101002030:351","95620210888:22","89699052451:339","54355896183:603","90276056210:416","97070482474:255"],["91179901463:250","94064178369:1","77737300070:455","23529025697:544","77151136503:11","93688854593:425","96498874000:274","98519364532:0","96458766498:5","61696166695:451","96827479823:1","91049653163:286","31697464859:0","84785728784:306","69234773883:1","93387103841:634","97368246335:209","84111408184:73","46838784242:236","94941571525:168","84949333562:152","54999738314:2","92679917724:592","16765384510:158","21835874401:838","11075371170:367","85480087626:209","10137342110:2","27064074436:1","84741722849:1"],["94239344942:561","21983923128:264","47432840623:1","83728223665:1","89145496946:969","84335450043:831","13393493729:529","32268934160:9","20648687876:2","86637563746:0","85683130594:105","89582230144:944","10952964487:2","18506925587:0","77814282180:354","12023605274:9","23244986330:7","35327464426:1","53451937774:440","79359623037:561","71376376710:1","39846074330:486","83546216623:919","33164515086:787"],["79359623037:561","71376376710:1","39846074330:486","83546216623:919","33164515086:787","85813640508:820","86699392059:887","84126898894:730","11408512504:4","84811573997:638","92128007687:738","81425741660:615","65429102878:612","89737160404:1049","85224506260:866","36028108679:696","84214350848:567","71936907074:675","86706026467:820","89884125922:893"],["89525079939:697","88292854353:758","22539159028:591","24907706345:705","86090113813:923","61125934055:666","55936024237:882","89655913146:996","53908794867:702","74011102450:710","85496172431:763","85492193102:873","60663153343:828","9575019023:871","17755887035:690","82857101216:859","84986489185:730","85570727309:687"]],[["93916761094:232","99827626067:6","99754582538:10","96827980496:310","99824936268:7","98650606114:107","98576606985:120","50639349745:524","84658608560:316","94250981621:358","82357624799:466","99819945142:7","98525305462:18","82389617976:81","92153853943:721","95778683231:50","64626459669:149","99965618920:1","99420102243:60","92199822644:13","98369417926:16","97001114760:118","99494434685:23","59370903951:268","99287079625:71","94173887022:327","92777930976:212","99861735800:5","94521301499:439","95308637893:244","95769323599:19","34059566603:244","74862107518:421","95334405229:10","98293037881:59","72556393224:67","48574428553:475","98322945413:41","87523099082:119","94171630408:46","97386202365:113","97548996706:221","98474022009:82","99046855633:56","99708846951:3","97202438473:57","99942567380:5","92256636996:63","92527477665:77","98892968353:107","97802026611:127","56745101867:592","98983998238:46","92725569634:566","98445126587:154","93003665169:410","94838454401:143","81481397584:377","97636789321:143","75583415582:547"],["99844938812:0","94185600980:514","99788887400:13","98443344207:107","97480899463:168","51000090427:22","99722691291:1","94459400655:406","97838935236:15","74812378496:563","92898206096:391","93639507418:616","91663531211:196","73000705077:410","99113124871:64","87829470009:468","96315948896:99","97635925363:112","98280354530:59","58363043435:28","24905124056:643","99638855270:27","98813357321:107","98024387038:79","96525516305:267","96258996814:185","97601000336:93","74670808358:69","68427009590:739","96286765328:308","81487058597:514","92220324788:114","99838930890:16","99543744845:10","97414053695:110","98319291341:84","87803332929:380","97312123001:116","88881154163:147","84659396565:792"],["93182354439:392","92848553504:706","92805900532:321","67071612634:125","92576258055:555","76019189938:0","77407743510:38","68461210470:634","93218881022:435","93368683298:237","56695947865:8","69589547446:0","67762087239:356","90084867202:303","95059751724:304","97203859583:268","98996469247:54","55414290939:1","47943388319:16","94339743183:480","95792077239:401","62697525609:240","59524388322:251","95974553779:341","97000835388:290","69067081041:26","79249624544:80","70882345657:21","79327056217:3","95581440948:8"],["69069823271:665","93685775160:626","82254455594:750","79597470290:720","51236047770:0","82988408999:799","67636252149:650","96119696731:379","93484494553:652","96879444850:256","39389723132:3","77068410844:171","49960303904:523","68492930059:82","57531199672:230","82132453466:11","41424087260:0","79696050217:4","87856690803:678","93902950480:474","93322507790:660","58479131968:7","89369896372:500","63592288789:314"],["81555324337:644","97136148342:3","95971602422:373","70149912912:478","74693097714:5","55006948146:604","97293558727:272","81194451298:775","81607481444:788","88357566081:207","94565199158:0","80634139297:697","81212321138:3","86532204900:364","92282441947:757","46928642488:683","80003866432:774","40267525135:934","68697904672:770","91081518832:907"],["68686531863:399","18485337223:780","76183039309:822","58223000046:829","87518208997:840","74252585757:732","65566580244:640","8795130876:709","89367753055:885","92811554066:571","87026731666:934","92261045873:782","33515000915:151","49084430314:667","78493304248:601","75410703669:803","82779485955:623","90247469818:1096"]]],[[["91235086170:715","61762562354:39","52201007894:589","98646426084:74","97691472432:81","83143023265:701","98889110196:84","39400336693:18","99380314703:22","71953704214:632","99897213633:3","2881441662:9","90344519847:977","21949479870:671","99247987624:73","7092966613:739","51727099841:740","5391601071:696","5235355997:461","64620053265:813","97568833173:184","92301425681:617","99948358156:1","91899845581:848","98680411622:73","90892866416:934","6404387933:713","93494172296:617","42927783227:549","1804539029:562","93486776728:618","98741386284:95","98009880219:111","92734274773:717","6176152602:879","92278514519:764","97136903439:277","3245737765:776","93904058390:570","24998141942:743","21960177538:530","23678224128:809","5380387252:637","98961280446:78","98828606608:88","41471157271:765","7222820767:682","12279141455:9","47782485333:753","98709646834:97","92136710793:808","95768754616:388","97277891342:263","97985908729:193","34125439305:666","92688579080:723","11188479966:648","95310281699:338","13258795977:711","50281575956:608"],["24535693946:743","94047124569:553","45829128717:647","45141871635:13","3880815898:632","71518721796:54","36029793658:23","41423333132:85","3628686478:741","46252018104:612","1659694758:10","72648877609:796","7142592351:15","55713710080:364","22411405024:709","46778815781:509","57146390390:665","95245603620:435","1188043651:0","27897715460:536","63950495880:539","91580609748:802","32239370620:827","52600962269:820","94075123369:330","22135855242:709","58720360395:649","77122324430:15","92407713744:278","1932591686:804","98791055610:91","99714227274:10","25934848929:646","91792090908:788","1425630002:160","94818361753:475","98048985379:108","16490157274:14","17858004340:109","49399570874:688"],["6345110206:634","6299813123:5","18320663386:6","97151722139:275","933203626:272","75196634399:744","6341437205:497","1777602840:1","4321835168:15","99125091313:31","96425017667:335","80570239989:0","89868037488:1032","90451131439:3","61874014647:746","6531353527:823","68027922124:834","5723180945:662","2904896026:618","24822267264:684","1355260798:2","93002587281:627","75599228114:5","28558878690:1","90889967984:920","5342263645:649","813905124:1","88724499942:738","6307675450:75","46151114036:107"],["619390666:25","40159272598:688","6126672913:0","5046555447:613","36860689223:84","13687170974:0","50193982165:858","62028303937:847","35697620721:3","95119571685:4","4001439214:665","92457386978:598","10776633796:573","1738528527:7","484297493:0","966093110:569","10704301143:6","11516549934:0","98034847151:0","5783619850:813","34249534603:618","41899928873:0","3982708995:696","90768179231:3"],["815016421:919","30806396787:0","12952367705:3","704926905:5","57828076940:134","90057454673:873","3449482331:7","7814587531:635","84618168238:674","4897594866:81","3489925753:651","18769649164:0","1229891006:552","5591923981:0","3961415912:748","37373453994:620","13101011641:74","3241657866:665","91743631267:719","88839539601:750"],["19824940167:599","3670845619:717","47884120865:690","7620860988:587","69198985317:1","3815282834:645","45224302816:772","5850761985:941","39403706651:768","52837687622:795","6396094580:842","3782012548:589","65700838724:512","29226891259:743","11350846717:451","71828273691:671","56945768265:472","21671838041:862"]],[["55644368031:570","24589153523:754","19534370487:77","61814872179:544","40321606951:728","68801115332:696","80894650822:855","97897176514:74","92788619238:709","94761287438:480","99299113949:25","98571766493:79","70910449974:765","85255113219:708","27239113914:14","87559280229:469","95780646485:142","97632277545:228","51167819534:25","77946627831:26","60703751385:569","43955000454:900","99599054187:15","94197511822:537","9933876176:24","21782347937:790","33475477171:662","45037282433:681","66148170890:523","96413931328:123","27157209830:739","30683561479:694","51037358336:684","57735590445:582","55721166391:657","44361517249:610","79904643252:782","20220547377:125","35863702137:786","15036207435:723","37286084433:661","45893444094:755","93802435352:459","8436459080:691","95997388779:369","98874240048:84","94710525329:281","97175868067:273","32825341530:705","65180740970:733","22208493326:491","96433977235:335","93150539047:661","76114244539:771","58438327104:782","42619491057:688","78575714369:745","27585072678:17","36329746970:566","90125118421:736"],["59621499058:183","90843959509:822","98723807488:96","88282016744:875","69559589999:97","95440993795:417","50278007691:38","17575041349:722","67847841030:622","23294423352:96","97173332646:273","89669658233:902","14104753805:772","97478150358:243","98678458676:73","62025293246:611","23350602638:464","93637120857:553","36558836188:827","96878794223:110","27545767205:11","11824222413:586","77473074616:664","42225393599:692","16062277636:77","65163570653:782","98327149932:92","97549025919:235","22107903469:629","81322289971:2","40311803840:784","90509004606:812","20780912065:455","25012042910:673","92548694812:744","9667638133:697","87986556683:330","88239405045:270","52525290058:28","51811013770:0"],["97366544167:253","91996135386:832","44984945370:3","50900732799:846","62858462787:360","31894323919:7","62499639681:771","94994168742:457","99711863741:6","72166903007:797","49427973579:73","44696261840:721","24519408770:0","10148506940:5","91643467400:675","76222495482:1","96763625340:7","89555696037:4","93085732372:246","92794276898:708","94938095702:11","95499500969:412","45790557245:675","95380093812:422","25704280176:631","15227561379:640","54502526543:216","63191326752:685","33835341673:1","90173837790:954"],["52585561089:0","21501047020:0","26242504094:795","60169670383:395","69511680496:836","47030680165:755","97991931373:112","20875815718:19","91010890762:800","36004555149:671","91774028695:656","68610484983:753","81227432105:842","34214141052:125","84691711671:703","69627179143:869","28970273925:587","15925347163:765","43660796055:833","57874472578:655","15107223432:8","22561062209:670","43671392489:654","29276947616:435"],["34757208872:529","7763485793:561","33019086827:7","47801609105:4","18079426484:4","63609259609:796","97629970451:228","97320364846:0","38002687788:809","29525633473:336","56420873818:751","35200909109:4","26732812973:3","85447340301:790","97752070231:216","45943260731:736","72881018690:781","89626724392:930","19555626486:815","57276406245:579"],["72306942291:156","13170489808:589","29713000941:824","45725529077:657","78883519216:718","63885800683:740","41892464499:466","74303287282:849","48516272209:759","18193143862:756","28387328817:752","62993620761:360","66858669196:95","43082062045:770","91171520533:781","18357469608:793","31622126014:716","54007129178:759"]],[["28495363646:701","98566453179:79","98713297887:97","22869958743:765","93285954201:643","52726999399:588","97027381306:106","99478190104:19","16718775430:11","71291178508:621","86927559299:569","55341615231:362","70797147189:492","12250938016:527","77725174615:583","91447108297:711","71540444467:603","99819016588:6","72269367907:526","92634384719:731","97339577386:256","92552357641:743","95191172655:439","65225248339:660","83830197166:741","8144281788:542","92834714003:703","90331263238:447","90059609352:854","57427866509:477","63347176372:542","85804167008:891","70703702054:690","99062072109:90","99469774619:19","49136918923:726","87166256764:806","96188969054:264","68979448561:701","92065085955:466","88816674851:603","30769605576:73","62819046482:545","58439857669:711","96450337652:193","99610843961:14","65072091323:762","92499658334:593","99049357474:72","95603568497:42","97084437227:104","7822679590:690","89601079647:927","95855516989:381","96589054834:118","90690949301:864","98838799316:87","84048212796:785","59153152221:743","65951631505:761"],["96684227488:316","95326303889:344","50224204527:669","63447878548:811","79796122784:805","30226111031:626","91692833514:831","81244599190:538","91911693023:846","96590487868:118","34610453452:93","94660561823:283","89695098249:512","95928908479:375","66323031879:719","54558074068:48","61746298540:579","95830974248:222","27763757449:1","92348970570:774","93905431366:570","78576910103:780","75927677822:23","32318187255:9","11988271793:79","18065646569:629","92343342686:775","97039785413:287","95342434470:246","26894356570:0","78504057195:650","92289390291:783","86715887153:813","97858798325:75","53854656585:585","45101760167:735","94470289034:509","53682566665:770","98167161463:102","87575827770:857"],["18491094310:1","54252224663:812","91304554237:0","11898795537:589","90720039822:814","70145920669:4","94944824742:462","88813157077:3","92051023628:822","14828185483:4","91570832582:799","92836046191:703","35883352927:0","28995554960:730","94925452289:464","23121523561:5","36246137651:0","93157449788:660","49396938345:567","48877422878:734","60131888403:8","91686583638:325","24650263033:4","26694058004:542","96315037744:343","14160383683:90","13852893714:605","47050834316:0","30991298858:5","77049758260:123"],["88272725316:0","65435740677:2","33277628477:674","17895608406:745","66352140797:24","48780174009:0","52495750373:1","64118089810:714","92960865673:685","93483352657:619","89224363390:776","45061534152:707","89936384041:425","96768579798:244","83023073591:669","66325972657:633","86536887628:704","17746151128:27","97602596248:243","74498520586:550","94897987590:246","71129242454:711","12817253117:399","95767063013:389"],["23676786507:1","58075410643:833","90145708063:136","56272757856:0","62102547035:0","54276515464:2","15863730691:0","73529701024:715","37791889411:657","71193513185:797","31195233023:917","91042788395:911","74567287837:610","46876522540:748","59017067408:556","69781302288:754","22608090120:83","10311932936:783","70905072910:697","88303816178:650"],["63922290202:10","79432404821:739","35159012502:725","91090928030:964","18346451814:73","71533120159:864","82632102741:746","52962802931:661","86198639082:927","78783095144:803","83122670834:832","42198299208:840","70245168650:853","30014880287:512","16560114312:470","42641954666:644","69900494828:756","42279471057:3"]],[["81257382359:756","71698887357:709","94031538536:438","99438055457:20","92367424512:771","91561382385:905","77842223825:46","31922476119:16","93753572019:587","87736135491:665","87939691068:31","72367836416:770","63313021334:23","92981315459:683","92525460347:590","42083118754:789","85778726959:17","69842779744:656","81394115078:679","44847013213:714","31859988134:787","73795712468:760","94337555267:523","80934590028:512","97466130452:141","80067156561:690","96252465648:128","95082062101:165","52801766853:83","30618174298:571","93846967807:333","66263779010:25","33385837008:17","93685279517:594","91445037653:340","51055768738:822","72022414936:686","99630150118:13","57745625941:727","48753488444:748","96745667206:114","47034102434:767","48351776837:873","88026794994:369","92878031495:403","93350897029:367","64943925373:494","69032811295:931","89381251134:736","97711237058:220","99529421093:17","86819790922:812","52319536998:776","71050349142:659","60073274084:833","97389433736:251","90159565597:868","57492507519:813","78350046513:480","76626025865:642"],["81391961474:799","99785154838:8","92821954903:704","18071123779:9","97018358552:106","63947504806:779","86291937955:815","51700711641:683","29177610730:283","91826480618:861","62783097135:580","50445971074:797","91314456364:715","77462406207:34","98284284382:95","50906209192:924","61904448792:769","64603492351:639","93262390130:646","52751022353:668","93182850385:656","96999717457:107","94794648480:476","95193917154:439","96326700119:343","88234847141:828","93524565424:614","60998811940:791","78955174536:22","97212078521:269","91411302692:648","51785571819:556","51621901136:207","94729616528:483","55532997787:789","77010570883:893","91741012415:186","37924755158:630","95153698459:163","99134567476:83"],["92568827662:741","92460001661:757","34706250364:0","44275213672:7","92712996372:0","30681861110:768","92496082261:594","38809448453:1","86050805002:740","57846213877:610","37010024680:732","95204007951:254","93452613912:360","79233467169:9","70896231063:739","65913790281:196","79352234501:863","92414161697:603","30105066211:89","80979173566:2","65738604495:3","58152472911:3","54094349857:747","29704767175:0","91523828230:886","63477534956:746","92433008846:601","69630320451:142","42982965218:364","38309675204:0"],["89845168339:817","49099544955:0","64282091775:0","63750592591:507","74462280992:669","93791062705:0","51934955711:913","94777049751:419","65078911939:825","23730959781:620","16395115047:769","49120314193:612","78505250233:639","75679398434:781","79061252769:780","90978699688:1006","84504048040:3","27832862972:676","89680932813:763","44814757514:671","25164344759:149","80541171054:1","24255340317:72","86381684437:743"],["76307272066:739","58753989623:97","86194888905:89","35506821925:342","37678380917:771","69296622401:0","61206091201:843","37303875201:764","29946386742:113","91267979347:1","93931725569:567","89288796916:1004","85551122761:815","16351216578:658","43140985562:529","29454017869:602","66169125969:741","33830061630:167","33856143433:884","45982755673:401"],["68787019193:108","45589221208:571","81645859875:586","79823008090:891","83239243962:827","26996883744:861","74688365557:735","88853330111:818","91094776125:978","44102644100:763","57724671386:743","47596753727:930","27045582099:451","57549252220:81","71439455268:779","75668921744:726","20292795085:796","91173773397:836"]],[["92408530052:765","89957267512:808","79343811360:788","65153943233:741","9926268261:96","95636515368:399","8192203690:643","75322990628:120","9547711837:673","97665062606:225","85352356977:770","94155247507:542","9511113864:493","8019312243:781","92598157208:737","92426288071:762","85600342406:695","97128533651:102","78710525775:18","61783461895:736","77818849732:606","91920445560:844","14290023056:324","89108340128:822","92162924710:804","61891934418:694","95721361053:393","8039961749:807","93893044551:570","6726767009:21","92399736353:443","88008132858:655","12414496014:606","88705962231:773","9179690132:676","84833225619:884","95201845648:254","96916946164:109","11055449163:608","82470679628:552","97322896330:258","98117266436:105","96862047852:303","92645481111:269","97081863216:283","98524922709:81","8441780875:606","85415347378:858","60197110937:738","91172445902:42","93751515270:587","96866125248:302","65520106761:673","98292168873:95","11983110654:599","58831719026:674","13612541997:791","98679792408:73","99011073220:75","95567238165:321"],["92329154074:778","11542893570:680","80498331043:823","9916949250:102","92123388084:639","91269304814:637","10113049444:696","59037567728:645","9368888150:716","93393886160:629","98201389438:64","88580607895:222","88414194004:898","7419151647:329","92415277276:764","94951128393:461","14454326901:834","11274589156:87","75141777908:677","11781401313:18","90497059752:826","96301256783:273","13521660479:87","87013133099:825","74424321062:617","91832027948:860","95105664638:447","95533030149:409","10142131424:16","89668378863:831","96010171852:368","91197569001:929","98768491387:93","84614687319:637","8579134003:5","77498453403:52","91961714327:837","82582239073:619","94416219480:514","13739067405:749"],["84614687319:637","8579134003:5","77498453403:52","91961714327:837","82582239073:619","94416219480:514","13739067405:749","13603527018:0","8818367034:493","13233565643:650","78151200605:816","90023401000:153","88029173102:0","10974563949:2","91032802636:705","93906666858:450","65458454109:0","11728503939:5","92555948832:430","83456219425:717","10273667714:83","13815493946:1","14145325679:0","9251534939:5","10776514111:4","14687403320:846","84032583848:0","80205627882:0","61231392716:753","12259173147:450"],["91032802636:705","93906666858:450","65458454109:0","11728503939:5","92555948832:430","83456219425:717","10273667714:83","13815493946:1","14145325679:0","9251534939:5","10776514111:4","14687403320:846","84032583848:0","80205627882:0","61231392716:753","12259173147:450","11124150147:662","9582653461:883","59983306255:747","73087206287:363","74316584060:763","89358120680:968","9346518554:741","13962526146:646"],["83456219425:717","10273667714:83","13815493946:1","14145325679:0","9251534939:5","10776514111:4","14687403320:846","84032583848:0","80205627882:0","61231392716:753","12259173147:450","11124150147:662","9582653461:883","59983306255:747","73087206287:363","74316584060:763","89358120680:968","9346518554:741","13962526146:646","14714569308:871"],["84032583848:0","80205627882:0","61231392716:753","12259173147:450","11124150147:662","9582653461:883","59983306255:747","73087206287:363","74316584060:763","89358120680:968","9346518554:741","13962526146:646","14714569308:871","87157805798:860"]],[["94845952205:472","20929267151:756","98747606174:94","79022037236:652","40272762156:670","90460499726:886","95831144169:383","89879635913:901","87311872975:497","15444074424:749","8083392065:592","95797705014:386","17684001571:714","96858911727:303","98524588249:81","47608973035:660","58272383103:470","98441983298:86","64311147567:527","90715051026:618","89320788251:295","93963211559:563","95441835575:417","15253150998:660","96706550647:115","94707360377:383","11938597366:510","44604775688:645","98710330063:97","89333142825:665","29966867225:627","34881980113:669","62249046475:782","22312086985:527","61516172176:19","12509280008:747","65208620374:31","37527392968:15","89702926028:829","89917408911:823","99217954778:76","72275144140:439","92578209154:740","44149532267:138","87018587915:19","15694109872:818","95265630705:159","81462417828:557","98442541187:86","99765213263:8","86477809281:42","97541903623:87","96193262046:354","96293485850:345","95485818870:20","42096225796:515","31974459478:625","83977229366:776","83231927598:840","96300604389:127"],["86918455363:638","99027906431:73","87371603885:52","91990291285:657","92090981198:786","80149071519:6","19166671107:19","56044395255:33","81588465818:49","92663958991:652","74040481579:676","90991065673:879","85204404163:431","96468734534:122","67423813441:654","27250381271:16","93491839631:488","85538166673:597","96682905471:316","97631428469:228","59472083239:672","47095043035:50","81120406329:555","99785710979:8","98859858971:86","89097020688:33","94075153771:551","92354888830:773","88137769691:555","80409070085:109","97442254530:247","47042194908:869","55687458016:132","62176583805:715","67705228528:757","81851614825:0","38323833298:229","10461790985:77","89577787809:814","8726519123:730"],["91182549789:765","59416370757:2","33659583231:2","30185973957:5","61695849384:0","52481150689:148","58720287276:10","32295175519:7","93798230508:3","53518383719:632","79652774559:330","27850907000:97","13219217219:0","94325634318:414","75199595240:9","59450135387:704","46990462264:80","79129822357:11","17894204536:1","47126525318:7","94937654030:100","26414953923:7","74866049351:126","7615379335:1","95951914985:373","87458887124:1","90629889658:793","89242619047:805","79658862379:0","74558114636:0"],["35311296308:0","63190024815:806","96659372076:7","31088075354:89","53842041418:726","93218171612:377","41921123552:6","72911163728:46","66767576143:3","89832697921:860","87501797830:0","65963854855:6","18911425343:668","63042479406:11","89149964067:954","86335649468:816","89893827397:985","61267491107:771","89257095737:869","83240258063:860","45679138670:771","56566288118:951","53531473991:884","70545922309:788"],["59574402869:9","85607245146:0","95718818706:393","43270249189:749","93843147267:455","90660445879:591","84638477907:804","50335954837:575","86262260587:729","48480537224:780","56510422886:4","48268587891:839","7855825828:648","57602722520:768","23697325810:384","81575850840:856","17350888230:511","55144846496:898","79771779109:0","79459123532:469"],["26243309910:585","87185480693:909","62437671008:838","92059587991:858","68886915018:655","17639400682:590","48157351596:732","64813633406:794","74437516843:716","62345240872:112","12852498526:726","23137309016:734","85096280514:860","30465417306:725","26968627877:661","76856422425:668","90534301552:740","50833121022:758"]],[["88816021368:54","70756983338:739","82914005520:702","57288105637:399","14730080688:585","94132912019:544","47396711324:744","93534495114:612","68206848706:680","98844780291:87","68104227512:526","93820800242:579","34952273861:722","92459176645:730","81734815453:614","98851904592:87","31541365821:752","52706901817:33","64485318895:32","37759526857:801","55638064380:706","92032260324:651","98281003612:95","24059584830:694","56670339607:869","76290292518:884","95651756217:399","52099863287:542","91070081463:963","95979289852:371","74189506188:630","93944517244:565","96400892733:195","95662820584:398","9824688917:753","75016528525:669","43591500648:703","25452093901:729","27965466790:548","90476066010:912","84786251733:586","80057159513:25","74859745700:21","85174300466:836","94196663725:311","93763455943:586","98307819052:94","93498637066:617","93398478376:364","40915587896:704","45301054255:583","92029010473:826","65692587084:591","55244671367:717","86744186902:642","99044461006:72","19096216593:679","77642308182:799","43452236305:562","61915798772:740"],["29446164774:610","75310145022:502","45829034206:610","99608779525:14","92188144672:620","98305183460:94","25756723922:770","77886935920:822","33921948973:568","86608942706:663","98918969636:38","98829898109:88","98522364924:81","82581647026:712","50336200242:270","91791706008:867","38064253591:785","37367363475:776","96381699558:339","45910036463:25","84569474645:824","27694154726:377","94264194383:531","94358796342:520","15941941638:606","50289488084:769","98836799287:87","99420898029:21","45871751869:9","90742727169:835","22092271074:159","65965914596:752","95555525413:150","49975549979:140","89573388637:242","26501331093:580","41804721683:632","50868884637:14","87697155592:760","99610237443:14"],["10958703329:35","65063235693:84","38154927455:5","28702325912:3","86604840406:646","29199860964:1","93532959112:3","90577406924:136","17727572413:611","51801590243:1","11087881176:2","27059300263:7","96173800707:355","80233150060:0","32344599496:0","90184171898:906","56529560305:4","78194244999:2","96039590584:366","67870616461:615","47859099881:6","55868195995:101","97063735317:285","96252528627:276","88445616178:787","92037663755:651","36498774065:5","94508946460:505","14572404274:2","85168687247:810"],["81010424774:823","36927018839:6","10069430114:3","51254598092:0","82610057849:931","91953563838:883","71301049622:425","69922225391:757","87967097464:0","70707600821:779","77478392877:653","65745236566:9","18077010415:0","41722558527:559","90768902278:680","66709032981:731","43244776139:745","78435722544:622","69049873755:867","90652949946:872","62367690377:662","91511968395:866","9588632099:7","90036294472:958"],["92724432455:135","84203534356:3","60582787852:0","79715217134:8","56737958222:759","12473868986:773","24029444469:86","72726092143:3","79746782736:741","33343128743:0","89115446370:884","84521515787:762","97485276985:0","46817679499:774","19286280956:946","83506092488:732","90105874354:653","22119593679:859","80763984873:716","91712367847:780"],["47250346022:129","91212707711:862","29741286115:813","14998330326:506","41341264091:719","35681419417:651","56935089972:76","30814668923:825","25434932297:936","66374209363:755","32231768974:744","91405131184:980","39271409522:893","38275779132:676","7801129121:827","89796082354:982","34305928546:641","42254346843:848"]],[["86070459690:488","92638533838:731","14824138499:801","87949391852:823","78776553704:24","99054318257:72","99922112488:2","92194135443:798","92999981934:537","92993879693:681","92083293503:645","97300849926:95","98820081133:89","94375195525:518","94987163762:265","97337348284:94","94235642400:196","93166767814:520","35934627605:802","20881307479:675","95530044413:409","95181536380:440","92513375195:591","98228254826:99","96247172149:349","87092297781:637","94701845931:486","98990582196:76","85376230619:902","99426277204:21","91294601815:44","40827496521:16","97058248767:285","95970094722:372","96805616033:242","94093969967:549","96149803213:282","94430801105:297","96203842210:204","97426120589:247","91855465990:735","94842536926:372","98013431790:111","97326483726:258","96465687832:192","92788626878:709","98982417761:77","95736160393:391","97550088530:235","94526208195:503","96616203289:321","93480788001:619","96789064380:307","88085267383:489","85469275542:858","51120426474:55","78802056831:725","96100888423:209","43443600884:666","94364158775:40"],["94761458189:480","19805255554:772","90872045335:686","99933848335:2","22241736142:102","96888812067:110","92527517967:275","91100753975:540","96179856886:355","94268360172:530","99752064526:9","95112789342:258","98914018572:81","97720727515:80","84501271085:834","87492664857:645","98458382353:85","90133231649:988","88829121889:516","95163185815:256","99681762543:11","94488362694:507","87759937229:525","92461665012:757","47627882347:603","87928281524:785","92540733963:427","99188708727:77","95422705975:418","90112084867:876","92905994787:49","91848936510:677","95658626930:398","91878807158:804","97674015927:224","94254119252:308","92748698037:715","94429118591:513","98601143248:77","92053452795:649"],["48854270569:1","85137749930:1","87292785531:795","84444484749:608","32030334965:703","95879958401:0","96141692140:282","89713766501:0","46896925093:716","95163163256:442","68948868310:685","96708254380:314","91353140843:940","97348999071:255","91308377006:748","96190461584:279","92323113321:779","90544794316:970","99092222223:87","91404852687:824","94934632393:366","93704331228:468","84336010172:562","92075478102:654","84872242987:395","91853030067:754","48972560369:638","69821278641:0","64667047662:785","90868562227:885"],["96609392018:322","95450303636:0","72466477178:0","76813173197:11","68746732649:652","62517064275:521","96142482927:301","67176648779:657","48850347438:641","94164233088:541","87234759147:765","94855049876:471","69860369730:774","94937530672:1","76629365010:744","90780031915:660","90737110664:867","66707892861:673","79664088054:794","90590269598:946","86994785725:508","87402910803:666","25522608076:667","91791715095:851"],["36014112469:2","88928889393:874","88334723816:0","74634182923:746","88873009505:779","30080370650:702","79438901809:553","92610787018:270","62987266683:786","88328696882:777","11357782631:5","60048142129:759","75831465914:774","62000363771:762","90219833179:515","80648781930:779","51801707267:625","59205895789:857","60240710323:87","70236858552:748"],["56126038047:752","86787547182:589","78405274989:737","66504510626:720","24532746597:792","89863740141:937","87123553367:807","89246511578:900","91651828395:768","57020672471:804","91923974296:859","45643341449:260","64435025331:688","55240201327:811","24749850997:846","90996498483:719","88188860157:881","62058228861:913"]],[["97502709597:240","25162331156:616","99478469647:19","91480097015:648","99726842441:10","92239763004:792","99949049913:1","71608425040:593","99469399459:19","92948475015:687","85159860964:725","14598204923:543","75793572742:657","91297310570:736","83663102595:679","93515314835:356","32701827265:672","97322168767:258","99650711259:12","89297814097:855","49418477527:625","93978530721:561","94005674005:323","97736851103:217","94435197609:348","92287090856:784","99097901075:31","97230698386:98","11503114137:669","93090125154:668","94989291766:458","93357677812:501","99219921212:75","64500549593:50","99640935600:13","94863734361:470","98739390070:95","96695844424:116","6954451659:92","93381627898:232","75729458630:446","98963561537:78","65919255766:24","92975008216:684","92256348240:789","98475136080:53","96028781001:135","90255311918:1072","64120155721:872","89457380019:28","24772538618:713","99052725554:72","83928338456:317","97955484260:72","51276950213:589","87658919729:712","95430840838:242","92742436754:414","15893301506:18","80738713688:577"],["77372759573:711","93908297637:569","98211439168:100","99604120235:14","94749985344:481","18797855625:545","93655294247:598","97106775267:280","41689627145:10","94898606768:467","44507388790:538","89514801454:823","99078855756:88","91147943195:703","92138352042:468","97962234702:72","97529521028:237","61466961304:658","95297546573:339","95123111857:257","97393238900:92","98146635320:65","95575387690:405","97533405759:237","93209729889:653","98639975174:75","93538168167:612","39833269800:14","92656983754:728","93115162388:665","72046040377:548","43301477015:15","13514379587:85","17838057480:471","56230349384:441","8603716929:4","99776778355:8","93298016614:642","51609098412:643","94334217311:192"],["90117185183:756","97671450149:3","7822570329:93","94642656851:492","94862526955:272","97064582663:225","90094708332:983","95606210401:402","92809483669:706","94994605106:168","58938843377:762","75970232751:92","98718481105:96","92452827636:759","94019563789:322","40332178868:0","93763850990:586","90668040047:815","92702029630:722","10668789617:84","70315356066:0","94793439730:276","93301314993:641","68478708715:3","35501525795:0","94435587555:297","93328332693:504","34494306922:727","76765387812:0","64044688210:821"],["68478708715:3","35501525795:0","94435587555:297","93328332693:504","34494306922:727","76765387812:0","64044688210:821","25790965878:0","47982724171:578","35457612601:630","89099393770:253","91794413878:734","89737982960:736","91193680479:914","54336664146:0","90016522425:725","47283242614:759","90202493880:916","71926392047:967","35295094852:683","84948911582:0","44178025042:4","52735071185:0","92371227970:771"],["84948911582:0","44178025042:4","52735071185:0","92371227970:771","97567642326:247","93468726932:621","16641557275:721","28995308957:663","92372713827:616","86891994188:735","83210809522:291","70441201999:801","32271407430:638","92236028943:798","93138579264:686","15103014308:738","89915475842:721","90571103273:935","54489274108:863","93535863409:581"],["80800081101:153","30922010717:780","93975736953:84","91290756552:967","77651933443:664","88974346208:881","82712258671:820","55507153900:529","90294636835:745","78856612567:731","84020914027:890","95127857308:445","57631353269:809","89620614168:823","89780216914:948","83699407133:452","89662169361:1003","85711053371:778"]],[["95085751752:260","96100400360:361","96015508023:368","96238539613:350","47930317562:39","93530678744:355","88836179742:853","96887221254:301","99342826318:23","99852756615:5","91875304739:673","93056180079:531","98774425357:92","93545753102:611","20640615925:456","94860446820:470","96350102530:342","9189803903:671","20038797320:74","96304175575:344","89877581982:888","95783896339:224","33506265613:669","86818483672:687","92024304866:827","83612332657:753","58657709875:14","27173695112:705","18691662459:18","94471495119:509","24615529840:83","45462664429:686","98266591317:96","99208876994:11","54363350456:16","93928983967:0","42796870848:1","41350815179:639","93867666604:453","96834225335:304","21790743306:0","35058377236:3","97530516162:237","90581875024:933","63447662943:695","21596949218:610","57989298683:784","94529620556:397"],["27173695112:705","18691662459:18","94471495119:509","24615529840:83","45462664429:686","98266591317:96","99208876994:11","54363350456:16","93928983967:0","42796870848:1","41350815179:639","93867666604:453","96834225335:304","21790743306:0","35058377236:3","97530516162:237","90581875024:933","63447662943:695","21596949218:610","57989298683:784","94529620556:397"],["93928983967:0","42796870848:1","41350815179:639","93867666604:453","96834225335:304","21790743306:0","35058377236:3","97530516162:237","90581875024:933","63447662943:695","21596949218:610","57989298683:784","94529620556:397"],["63447662943:695","21596949218:610","57989298683:784","94529620556:397"],["57989298683:784","94529620556:397"],["94529620556:397"]],[["98402092566:89","96613927350:321","91379418980:836","97644405568:227","93334356517:637","99608472038:14","99937777288:2","92980732903:683","99472492852:19","98214272433:99","93556834814:609","99712187035:10","52425444539:782","46644050673:690","92664499204:268","97941405667:73","98453667739:85","89944931400:839","94530767123:397","95275384953:250","23377819976:785","97980170010:112","47088679817:649","22526832986:643","96763592956:114","94551438529:500","91130128030:712","95476100226:414","52851360151:834","18246048672:76","93111796247:385","84647214820:883","98299125046:94","91848569405:411","96214693404:278","75566905532:306","97032745603:106","94722235616:280","97052028452:285","42494708712:695","71092189709:1","76477207179:783","81364810053:781","99161203048:80","96652598509:117","92106808455:813","93763111685:462","93573616422:608","85461098906:752","99701554966:11","97631940304:84","93982331404:443","75389474767:740","98360989161:91","92731055145:718","93254045103:647","89461155344:884","74733734893:683","91201287069:854","96574778176:255"],["95123375119:445","99610090942:14","49936660968:7","94475747527:12","10707458046:443","52268118582:686","86119197903:639","92196885605:644","77732103763:707","98611312466:77","96690531139:315","31756169886:605","85265269040:674","93446488245:623","97623909364:228","93305673017:641","99782253392:8","94778835114:277","98684664518:72","88290137505:769","11686220997:88","80678769581:870","43865219380:707","92740702961:716","94940074740:267","97425914731:10","8793439116:20","10791797979:24","94500984604:506","91343805152:878","92956480397:686","7043642968:74","98306057090:94","92495328848:506","64768172302:665","14724765974:647","74359921928:752","87578018537:903","97579073130:232","99769120165:8"],["76331699077:804","20957183350:90","91844543737:857","89451559865:2","28152434768:6","82670263298:120","92590924218:582","44719519835:223","18515012927:73","77030413105:12","93312797571:640","23817625020:1","97566536163:234","92436868151:600","96675868897:316","21782909408:3","98022733082:1","75182455669:5","70000518911:0","65268507165:112","93133774764:663","80329462005:0","97652435639:238","29090882313:707","92166537432:0","70456790016:717","29617480421:525","34687774698:870","51722392225:690","89656667941:863"],["75182455669:5","70000518911:0","65268507165:112","93133774764:663","80329462005:0","97652435639:238","29090882313:707","92166537432:0","70456790016:717","29617480421:525","34687774698:870","51722392225:690","89656667941:863","64657804620:620","87930324984:10","52119149774:0","79816689041:97","13737494296:733","87115878691:806","23415223488:594","89150066680:1024","92241897872:817","93560536611:609","24745769510:730"],["70456790016:717","29617480421:525","34687774698:870","51722392225:690","89656667941:863","64657804620:620","87930324984:10","52119149774:0","79816689041:97","13737494296:733","87115878691:806","23415223488:594","89150066680:1024","92241897872:817","93560536611:609","24745769510:730","88590271324:789","29427253821:863","50275997766:581","41915853877:779"],["93560536611:609","24745769510:730","88590271324:789","29427253821:863","50275997766:581","41915853877:779","12167298367:709","91222603840:807","45097230401:359","41372871702:811","16404184897:850","87428610058:779","77436119773:617","21664772261:533","16894169057:88","20663748058:760","23600506316:795","11927321743:570"]]],[[["28020143931:735","92859944337:552","97854794932:75","96382312783:124","95262837126:433","1212937723:273","91882950558:672","99701533461:11","95419835186:418","94754251417:480","96556188268:120","95341755897:336","99408332788:21","5863484908:732","799717166:737","98189488826:64","97000248447:107","98755728658:93","15468406089:637","94450922794:295","92367422953:771","50483503625:626","99598874987:15","99945310930:1","99376714620:22","99582686051:15","98428816059:87","98332011817:92","93414846329:627","98786313876:91","98284466147:95","97617768642:228","94826667957:474","84570603552:573","98898869502:38","27854862638:738","92214193060:460","97011582558:290","54356650089:33","94739128142:482","16958793900:0","7143662234:611","94709789690:485","6449116314:86","94758760062:480","2718114372:782","11721717484:631","94954814955:461"],["98898869502:38","27854862638:738","92214193060:460","97011582558:290","54356650089:33","94739128142:482","16958793900:0","7143662234:611","94709789690:485","6449116314:86","94758760062:480","2718114372:782","11721717484:631","94954814955:461"],["16958793900:0","7143662234:611","94709789690:485","6449116314:86","94758760062:480","2718114372:782","11721717484:631","94954814955:461"],["6449116314:86","94758760062:480","2718114372:782","11721717484:631","94954814955:461"],["2718114372:782","11721717484:631","94954814955:461"],["11721717484:631","94954814955:461"]],[["96101254220:361","92897789838:694","32499575056:670","47353838558:731","98399203220:89","98434071422:86","68049550371:798","94232669741:533","57830525188:808","86836728172:821","63093103282:719","93169400431:658","68829984197:741","98986965356:76","92772683518:561","95076417049:450","94282510969:529","94075737525:551","52016388553:546","59734194495:592","41483433227:764","56278020987:690","99416970654:21","99854991138:5","97917484224:73","25213300242:686","93377947169:365","92199479211:798","93571636002:608","55915916916:680","36863458610:809","92827322384:703","98036106357:109","35575548227:790","94395124998:393","95721198278:393","94714714341:280","96257373280:348","14534925186:742","17521005978:788","53656390669:692"],["55915916916:680","36863458610:809","92827322384:703","98036106357:109","35575548227:790","94395124998:393","95721198278:393","94714714341:280","96257373280:348","14534925186:742","17521005978:788","53656390669:692"],["96257373280:348","14534925186:742","17521005978:788","53656390669:692"],["14534925186:742","17521005978:788","53656390669:692"],["17521005978:788","53656390669:692"],[]],[["71390568874:892","97758996088:79","88759871364:792","93195038912:655","97177260296:273","99426728822:21","98637545378:75","95712195361:393","93819629685:579","90931934942:830","98324301728:93","13619235209:875","95050690328:261","99485358882:18","98840550859:87","99137198871:83","94938879655:268","98916261559:38","91732449931:861","97429719128:247","99893912609:3","97203840301:99","93856831220:575","96665370364:116","92563857732:429","28587238177:654","93617920344:603","24971589037:138","97039677736:106","73343557947:742","98764701946:93","99970233059:1","98233227536:98","94846822751:472","94353548711:521","95492016871:325","15849059344:715","98647608812:74","98293702886:95","99046344540:72","92884296368:549","92475037245:755","98521509909:81","93192027261:241","98433560887:86","91988114951:833","89805435019:739","97658320023:225","98057393305:108","93758054269:463","99573281944:16","98324294641:93","92432766213:761","90635205489:790","92062458630:302","98229737145:62","98834131347:87","98579423008:78","73385319985:678","96014269614:368"],["91862255791:801","98833478509:87","93410017596:495","85999645711:622","98098931482:67","92879954616:697","96187090015:279","98994677522:75","96406055521:195","99825723001:6","92262261222:456","62605050503:753","66862635032:8","94174173708:199","98491419955:83","92311238140:780","95818325735:384","95190979774:347","93154992788:243","93652009212:220","63182762168:134","91757987288:873","96103201610:285","92831095051:407","92322126999:779","93254668824:2","97719645139:219","83741806104:726","94256976217:531","93414748554:495","36448625320:646","94196089561:537","92122341125:811","93398662021:629","92258697002:456","84204983460:77","91115118988:636","34339025449:744","60973831361:912","88248307154:950"],["91757987288:873","96103201610:285","92831095051:407","92322126999:779","93254668824:2","97719645139:219","83741806104:726","94256976217:531","93414748554:495","36448625320:646","94196089561:537","92122341125:811","93398662021:629","92258697002:456","84204983460:77","91115118988:636","34339025449:744","60973831361:912","88248307154:950","57273614581:691"],["83741806104:726","94256976217:531","93414748554:495","36448625320:646","94196089561:537","92122341125:811","93398662021:629","92258697002:456","84204983460:77","91115118988:636","34339025449:744","60973831361:912","88248307154:950","57273614581:691"],["94196089561:537","92122341125:811","93398662021:629","92258697002:456","84204983460:77","91115118988:636","34339025449:744","60973831361:912","88248307154:950","57273614581:691"],["84204983460:77","91115118988:636","34339025449:744","60973831361:912","88248307154:950","57273614581:691"]],[["97319973210:258","95796890489:386","97766575356:79","97183653994:100","16601746802:646","98443293872:86","89841273453:814","95352283698:156","93899332504:570","92075042237:646","93732810954:465","93962664304:563","91130235182:910","92875966936:697","98004709618:111","93104953706:386","87223244213:479","95586802871:234","95358348623:424","63904406458:881","98470091045:84","96711557351:115","95751247032:390","57752405338:636","22746777198:779","98467162365:54","97403486624:92","58486037294:818","48437635556:775","73329550672:36","75061304630:740","95192027572:439","96849165954:304","82862134197:786","99782271510:8","92380957381:769","94281851119:61","93040600741:248","99401785619:21","97306948654:260","78943569763:14","90078801498:925","90031303542:874","96052475699:134","93168022604:658","22791017716:660","99097517946:86","98918702858:38","92743852871:565","94841173298:472","46266411740:721","99130825126:83","15738752844:684","99916393758:2","97354881349:255","92301156116:781","96316909492:199","93789005048:583","87429996522:344","89662002933:907"],["92754812182:413","95578125741:405","92784253335:411","89607135793:932","96559660792:188","41199067550:596","52871970698:549","85143053917:592","88902821182:591","92458191797:598","99393117558:22","74688134454:806","90900768362:1001","93835807228:456","94579271386:498","98608585619:77","91963780096:837","99949610866:1","99702344082:11","78483364801:262","85623701113:783","99840131441:5","97527245126:238","94704761228:485","75782567919:840","91306686845:396","90993666604:957","97107008360:221","95956278289:216","92505320977:750","59013793472:646","84293237829:667","37275689645:756","97699135218:221","94958238905:461","92438378502:600","33320082231:760","34095730686:798","55498529941:885","88681150369:654"],["94704761228:485","75782567919:840","91306686845:396","90993666604:957","97107008360:221","95956278289:216","92505320977:750","59013793472:646","84293237829:667","37275689645:756","97699135218:221","94958238905:461","92438378502:600","33320082231:760","34095730686:798","55498529941:885","88681150369:654","91019271614:841","70968604215:491","83092129492:796","89285650381:956","68306872918:793","49465126512:652"],["84293237829:667","37275689645:756","97699135218:221","94958238905:461","92438378502:600","33320082231:760","34095730686:798","55498529941:885","88681150369:654","91019271614:841","70968604215:491","83092129492:796","89285650381:956","68306872918:793","49465126512:652"],["34095730686:798","55498529941:885","88681150369:654","91019271614:841","70968604215:491","83092129492:796","89285650381:956","68306872918:793","49465126512:652"],["91019271614:841","70968604215:491","83092129492:796","89285650381:956","68306872918:793","49465126512:652"]],[["73029174902:697","98301947343:94","96657476338:318","93069894235:671","95160129962:442","98448978258:54","97231409034:267","98566670031:79","97639266113:227","14077098573:814","94989747785:457","10116294640:734","94485488195:508","92556710223:742","11732088927:468","94596259594:496","93813132318:336","82017029876:814"],["97639266113:227","14077098573:814","94989747785:457","10116294640:734","94485488195:508","92556710223:742","11732088927:468","94596259594:496","93813132318:336","82017029876:814"],["11732088927:468","94596259594:496","93813132318:336","82017029876:814"],["82017029876:814"],["82017029876:814"],[]],[["95876353883:140","93194997622:655","94363473998:520","54228148562:579","99849290485:5","50286808559:790","75078614779:798","70387428395:790","94068819718:551","29083367777:626","86919143524:525","94078673313:319","99479889176:19","95133973222:163","90224638320:776","93898669272:570","93864473404:453","98994593086:75","94240047590:420","98314201500:94","99830872870:6","91300068923:750","93972160643:562","98692879958:46","99174645348:79","52401217888:890","94010215853:558","87619875407:943","98483355001:84","95215366708:161","77109177874:773","98023683309:110","99721385184:10","98243365559:97","98878116340:84","92240425374:624","44898013018:691","99293289708:25","95670649191:397","97689800806:222","91676478138:879","93751249451:587","74248295626:576","48457965945:829","36161302845:810","29843992316:728","88733803118:856","95447278964:417","77235512885:0","92469915547:278","17573775800:830","49710665577:4","89274092538:876","93545944490:611","93125336734:524","88609702138:779","90081925955:922"],["93751249451:587","74248295626:576","48457965945:829","36161302845:810","29843992316:728","88733803118:856","95447278964:417","77235512885:0","92469915547:278","17573775800:830","49710665577:4","89274092538:876","93545944490:611","93125336734:524","88609702138:779","90081925955:922"],["29843992316:728","88733803118:856","95447278964:417","77235512885:0","92469915547:278","17573775800:830","49710665577:4","89274092538:876","93545944490:611","93125336734:524","88609702138:779","90081925955:922"],["93125336734:524","88609702138:779","90081925955:922"],[],[]],[["96134224407:359","93273598560:373","95654979066:231","28381322369:16","99544135096:17","93675572999:596","19506626770:696","94499473326:293","99673377190:12","36825360299:550","97754638776:79","88432715432:673","92869251045:698","99711896523:10","97408903291:249","98508101613:83","95683823461:229","99304230537:24","97211273078:269","93975534266:325","89848801679:916","95994297985:136","52626856481:646","50239045327:764","99002958731:75","96453961522:263","95761401274:389","95838202950:221","35404925128:726","93835583564:577","92257272531:789","50035562344:801","95612017877:401","95666659471:398","29163778208:8","83879595648:818","56610220719:605","90551752481:924"],["92257272531:789","50035562344:801","95612017877:401","95666659471:398","29163778208:8","83879595648:818","56610220719:605","90551752481:924"],["95666659471:398","29163778208:8","83879595648:818","56610220719:605","90551752481:924"],["83879595648:818","56610220719:605","90551752481:924"],["83879595648:818","56610220719:605","90551752481:924"],["90551752481:924"]],[["93014376686:679","94500977861:293","95142863339:163","98145183296:103","99535633025:17","93119320773:665","98520098233:81","23401507783:706","93448856798:360","78283183838:746","99280863537:25","93485951544:618","98412631455:88","97608274430:84","91788017573:868","97261199972:265","99060281774:90","69948462064:765","98949196014:79","98468445656:85","59210619148:542","83855729059:874","97100672254:281","99841709027:5","99944158572:1","96512442575:328","92797393574:559","33409849518:13","96832649691:304","97039987720:106","98660692732:74","92520416836:591","87553525734:458","89030326350:712","93344813006:636","53617420423:670","98310060136:94","90332938142:880","92386561992:768","95167040003:162","96573971123:119","96207651947:352","58617872803:776","98216512695:99","99927623299:2","95182614638:162","95609470807:233","98619160150:76","99303918552:24","98383304303:90","90165692213:779","99246892791:73","91038547651:570","96256624738:348","93422779798:495","94417747720:514","93033307783:534","92945524047:687","95473832385:414","91602458220:1"],["95609470807:233","98619160150:76","99303918552:24","98383304303:90","90165692213:779","99246892791:73","91038547651:570","96256624738:348","93422779798:495","94417747720:514","93033307783:534","92945524047:687","95473832385:414","91602458220:1","79707790541:754"],["96256624738:348","93422779798:495","94417747720:514","93033307783:534","92945524047:687","95473832385:414","91602458220:1","79707790541:754"],[],[],[]],[["93630817206:601","99779899011:8","96124938603:359","96470270171:122","97488994873:89","98045591328:109","96447729590:123","95004708402:168","91638504852:892","87419961393:759","92805074645:707","22069676535:734","93318778335:639","99718448336:10","98404682680:88","98788351334:91","99367403603:22","34617807470:690","61806031900:437","97884593465:74","94978329228:459","99942476398:2","98273070992:96","83298023148:818","97710847478:220","94424991559:513","94373245100:519","96092372625:361","98259068769:97","95234422526:436","96698967360:115","99093765826:87","89812056813:857","95289300846:430","94186155778:538","94929475376:464","93668513946:471","99754425870:9","97388199576:251","93469542126:228","89991647542:727","95022245294:263","96050751029:365"],["95289300846:430","94186155778:538","94929475376:464","93668513946:471","99754425870:9","97388199576:251","93469542126:228","89991647542:727","95022245294:263","96050751029:365"],["97388199576:251","93469542126:228","89991647542:727","95022245294:263","96050751029:365"],["89991647542:727","95022245294:263","96050751029:365"],["89991647542:727","95022245294:263","96050751029:365"],["96050751029:365"]],[["99562845270:16","84638276978:770","93571640291:608","94116853968:546","81447362992:666","94616235979:390"],["93571640291:608","94116853968:546","81447362992:666","94616235979:390"],["81447362992:666","94616235979:390"],["94616235979:390"],[],[]],[["84750347218:864","99528609205:17","99989231380:0","99688996940:11","99556166820:16","98676346866:73","90726253359:860","83585409739:892","88800189391:391","33811131888:697","78923756080:819","98458953764:85","98542126578:80","99676308921:11","94481102374:508","98502663690:83","94161757111:541","98173626916:102","97556112630:86","96660799923:317","95001948967:168","99795746566:7","95743601401:391","96604570668:322","96413338758:194","90459752400:920","83902032571:749","94266838727:530","95891479737:379","97477441426:243","96518459454:328","96631359366:320","95132094090:257","97667466270:224","91457831441:883","99774274709:8","99075349485:89","95081542924:449","39013847327:707","95165825442:441"],["91457831441:883","99774274709:8","99075349485:89","95081542924:449","39013847327:707","95165825442:441"],["95081542924:449","39013847327:707","95165825442:441"],["95165825442:441"],[],[]]],[[[],[],[],[],[],[]],[["92187504982:463"],["92187504982:463"],[],[],[],[]],[[],[],[],[],[],[]],[[],[],[],[],[],[]],[[],[],[],[],[],[]],[[],[],[],[],[],[]],[[],[],[],[],[],[]],[["97415032484:91"],[],[],[],[],[]],[["98283165831:95"],[],[],[],[],[]],[[],[],[],[],[],[]],[[],[],[],[],[],[]]]];
const DRAMA_WINDOWS=[
  {low:6,high:7,minimum:3,maximum:6},
  {low:9,high:9,minimum:9,maximum:12},
];
const DRAMA_RESERVE_LEVELS=[0,2,4,6,7,9];
const reserveLevel=drama=>Math.max(0,DRAMA_RESERVE_LEVELS.findIndex(level=>level>=drama));
const normalizeName=name=>name.normalize('NFKC').replace(/[\s·・.'’\-]/g,'').toLowerCase();
const famousNames=new Set(HISTORICAL_ROWS.map(row=>normalizeName(row[1])));
const vividBynames=new Set(['岩雀','赤石','小鹿','北风','芦苇','细雨','白羽','星火','稻香','雨季','白鹭','河湾','木棉','玉米','雨水','白云','山谷','白石']);
const BASE_START=10;
const readPity=(p,cap,keys)=>p&&typeof p==='object'&&!p.off?{off:false,boost:Math.max(0,Math.min(cap,Number(p.boost)||0))}:{off:p?true:keys.length>0,boost:0};
const DRAW_AURA_TIME=180000,STREAK_TIME=180000,LEVEL_WINDOW=60000,STREAK_LEVELS=10;
// Keep valid deadlines earned under the previous durations until they expire.
const AURA_READ_LIMIT={draw:600000,gift:180000};
let save;
const LEVEL_START=[40000,10000,400,20,1],LEVEL_FULL=BASE_CARD_WEIGHTS.slice(),LEVEL_REFERENCE=100,LEVEL_CELLS=10,LEVEL_CHARGE=[1,2,4,8,16];
const LEVEL_REFERENCE_SHARES=weightShares(LEVEL_FULL);
const LEVEL_NEXT_SHARES=weightShares(originalLevelWeights(LEVEL_REFERENCE+1));
const HIGH_LEVEL_CURVES=[.10,.01,.001].map((target,i)=>{
  const tier=i+2,start=LEVEL_REFERENCE_SHARES[tier],gap=target-start;
  const rate=Math.log1p(-(LEVEL_NEXT_SHARES[tier]-start)/gap);
  return {start,gap,rate};
});
const NAME_LANGS={
  en:['british','north'],es:['iberian','spanish'],pt:['brazil'],fr:['french'],it:['italian'],de:['europe'],ru:['russian'],tr:['turkish'],
  vi:['vietnam'],th:['thai'],tl:['filipino'],id:['indoModern','southeast'],ko:['korea'],ja:['japan'],zh:['chinaEarly','chinaImperial','chinaModern'],
  ar:['west'],fa:['persian','iran'],hi:['india','tamil'],ur:['southasiaMuslim'],ea:['eastafrica','swahili'],wa:['africa'],
};
const NAME_DICT={
  en:'john james william thomas george henry richard edward charles robert michael david daniel matthew andrew christopher joseph mark paul steven kevin brian jason ryan jack harry oliver charlie noah liam ethan mason logan tyler austin brandon justin mary elizabeth sarah emily emma olivia jessica jennifer ashley amanda megan lauren hannah grace chloe lily sophie charlotte amelia ella jane anne margaret susan karen nancy linda patricia barbara helen ruth smith jones williams brown taylor davies evans wilson johnson roberts walker wright thompson white hughes green hall wood harris clarke jackson miller davis moore anderson martin clark lewis young allen king scott baker adams nelson hill campbell mitchell carter phillips parker cook morgan bell murphy bailey cooper richardson cox howard ward peterson gray watson brooks kelly sanders price bennett barnes ross henderson coleman jenkins perry powell long patterson butler simmons foster bryant alexander russell griffin hayes myers ford hamilton graham sullivan wallace west cole stewart',
  es:'jose juan antonio francisco manuel pedro diego miguel luis fernando alonso rodrigo javier pablo carlos alejandro sergio jorge alberto raul ruben enrique ramon andres santiago mateo sebastian valentina camila sofia lucia maria carmen isabel ana juana ines catalina teresa rosa pilar dolores mercedes elena paula laura marta cristina guadalupe ximena daniela gabriela fernanda alejandra garcia fernandez gonzalez rodriguez lopez martinez sanchez perez gomez martin jimenez ruiz hernandez diaz moreno alvarez munoz romero navarro torres dominguez vazquez ramos gil ramirez serrano blanco molina morales ortega delgado castro ortiz rubio marin sanz nunez iglesias medina garrido cortes castillo santos guerrero lozano cano prieto mendez cruz flores herrera pena leon marquez cabrera gallego calvo vidal campos reyes vega fuentes carrasco diez caballero nieto aguilar pascual herrero montero lorenzo hidalgo gimenez ibanez ferrer duran santiago benitez mora vicente vargas arias carmona crespo roman pastor soto saez velasco moya soler parra esteban bravo gallardo rojas',
  pt:'joao jose antonio francisco carlos paulo pedro lucas gabriel rafael marcos luiz felipe thiago tiago danilo mateus matheus guilherme gustavo bruno rodrigo leonardo eduardo vinicius caio enzo heitor davi arthur maria ana francisca antonia adriana juliana marcia fernanda patricia aline camila bruna leticia larissa beatriz mariana gabriela vitoria isabela manuela silva santos oliveira souza sousa rodrigues ferreira alves pereira lima gomes costa ribeiro martins carvalho araujo melo barbosa cardoso rocha dias nascimento andrade moreira nunes marques machado mendes freitas cavalcanti ramos monteiro moura correia teixeira vieira pinto azevedo goncalves fernandes',
  fr:'jean pierre louis michel philippe francois jacques henri andre rene guillaume nicolas hubert etienne julien mathieu thierry olivier pascal laurent bernard christophe sebastien vincent antoine maxime alexandre benoit yves gerard marie jeanne catherine isabelle sophie camille marguerite louise antoinette claire mathilde juliette josephine helene nathalie sylvie veronique chantal brigitte celine aurelie amelie manon chloe lea martin bernard dubois thomas robert richard petit durand leroy moreau simon laurent lefebvre michel garcia david bertrand roux vincent fournier morel girard andre lefevre mercier dupont lambert bonnet francois martinez legrand garnier faure rousseau blanc guerin muller henry roussel nicolas perrin morin mathieu clement gauthier dumont lopez fontaine chevalier robin',
  it:'giuseppe giovanni antonio marco luca francesco pietro paolo lorenzo alessandro andrea matteo giulio enrico carlo filippo stefano roberto massimo davide riccardo leonardo gabriele salvatore vincenzo domenico mario luigi angelo maria giulia sofia chiara francesca lucia rosa anna eleonora bianca caterina isabella alda giuseppina giovanna valentina martina alessia federica elisa silvia rossi russo ferrari esposito bianchi romano colombo ricci marino greco bruno gallo conti deluca costa giordano mancini rizzo lombardi moretti barbieri fontana santoro mariani rinaldi caruso ferrara galli martini leone longo gentile martinelli vitale lombardo serra coppola desantis dangelo marchetti parisi villa conte ferraro ferri fabbri bianco marchi grasso valentini messina sala deangelis gatti pellegrini palumbo sanna farina rizzi monti cattaneo moretti',
  de:'hans peter klaus jurgen wolfgang dieter gunter helmut heinz karl friedrich wilhelm heinrich otto hermann ernst walter fritz ludwig johann lukas leon finn jonas felix maximilian paul elias ben noah luis emil anton jan stefan andreas thomas michael markus florian tobias sebastian matthias dirk uwe sven ursula ingrid helga gisela renate monika sabine petra claudia andrea birgit brigitte heike anja katrin julia lena hanna mia emma lea sophie marie anna laura lara greta frieda muller schmidt schneider fischer weber meyer wagner becker schulz hoffmann schafer koch bauer richter klein wolf schroder neumann schwarz zimmermann braun kruger hofmann hartmann lange schmitt werner schmitz krause meier lehmann schmid schulze maier kohler herrmann konig walter mayer huber kaiser fuchs peters lang scholz moller weiss jung hahn vogel friedrich keller gunther frank berger winkler roth beck lorenz baumann franke albrecht schuster simon ludwig bohm winter kraus martin schumacher kramer vogt stein jager otto sommer gross seidel heinrich brandt haas schreiber graf schulte dietrich ziegler kuhn kuhn pohl engel horn busch bergmann thomas voigt sauer arnold wolff pfeiffer de van der den jansen janssen visser smit bakker vries meijer bos mulder dekker brouwer kowalski nowak wisniewski wojcik kowalczyk kaminski lewandowski zielinski szymanski wozniak dabrowski kozlowski andersson johansson karlsson nilsson eriksson larsson olsson persson svensson gustafsson hansen nielsen jensen pedersen olsen larsen novak svoboda dvorak nagy kovacs toth szabo horvath',
  ru:'ivan dmitry dmitri sergey sergei alexei alexey mikhail nikolai andrei andrey vladimir boris yuri yury vasily petr pyotr alexander grigory fyodor pavel leonid viktor oleg igor anatoly evgeny yevgeny maxim artem denis roman vitaly natasha natalia olga irina tatiana tatyana anastasia ekaterina yekaterina svetlana ludmila lyudmila galina elena yelena valentina nina daria darya ksenia oksana yulia marina larisa vera nadezhda polina sofia alina ivanov petrov smirnov popov sokolov kuznetsov morozov volkov lebedev kozlov novikov fedorov mikhailov pavlov semenov stepanov orlov makarov nikolaev zakharov zaitsev solovyov borisov yakovlev grigoriev romanov vorobyov sergeev frolov alexandrov dmitriev korolev gusev kiselev ilyin maksimov polyakov sorokin vinogradov kovalev belov medvedev antonov tarasov zhukov baranov filippov komarov davydov belyaev gerasimov bogdanov osipov sidorov matveev titov markov mironov krylov kulikov karpov vlasov melnikov denisov gavrilov tikhonov kazakov afanasyev danilov savelyev timofeev fomin chernov abramov martynov efimov fedotov shcherbakov nazarov kalinin isaev chernyshev bykov maslov rodionov konovalov lazarev voronin klimov filatov ponomarev golubev kudryavtsev prokhorov naumov potapov zhuravlev ovchinnikov trofimov leonov sobolev ermakov kolesnikov goncharov emelyanov nikiforov grachev kotov grishin efremov arkhipov gromov kirillov malyshev panov moiseev rumyantsev akimov kondratyev biryukov gorbunov anisimov eremin tikhomirov galkin lukyanov mikheev skvortsov yudin belousov nesterov simonov prokofyev kharitonov knyazev tsvetkov levin mitrofanov voronov shevchenko kovalenko bondarenko tkachenko kravchenko boyko melnyk',
  tr:'mustafa ahmet ahmed mehmet hasan osman emre burak kemal arslan hakan cetin omer selim ibrahim yildirim murat bayram tarkan huseyin ali halil suleyman yusuf ismail recep ramazan kadir orhan erdogan serkan volkan baris tolga can efe kerem berk eren ayse fatma zeynep elif merve hatice emine gul sevim esra demet yurda tuba gulten feride nazli ozlem sibel derya burcu ebru gamze yasemin selin ceren yilmaz kaya demir sahin celik aydin ozturk aslan dogan koc yildiz ozkan cakir korkmaz ozdemir arslan kilic sari aksoy polat erdem kurt ozer bulut keskin unal guler tekin yavuz cetin gunes karaca tas uysal akin bozkurt durmaz kaplan',
  vi:'nguyen tran le pham hoang huynh phan vu vo dang bui do ho ngo duong ly van thi minh duc quang thanh hung tuan anh dung long nam hai son trung hieu khanh phuong linh huong lan mai hoa thu trang ngoc thuy hien tuyet hang',
  th:'somchai somsak prasert prayut thaksin chuan banharn surayud anand sarit chatchai suchinda thanom samak somkid wichai anan supachai kittisak siriporn somsri malee suda nipa yingluck pranee wanna kanya ratana boonmee srisuk chaiyaporn thongchai saengthong wongsuwan sukhum charoen kaewkla rattanakorn',
  tl:'dela delacruz cruz reyes bautista ocampo mendoza aquino marcos ramos santos villanueva castillo navarro macapagal estrada duterte rizal bonifacio aguinaldo mabini dimaculangan dimagiba bayani maganda ligaya marites jhun rommel arnel jomar mylene rowena maricel jocelyn analyn',
  id:'agung budi adi bayu hasan riza farid dharma wayan made nyoman ketut putu gede dewi sri ayu rani tika yuli wida tiwi maya rina putra saputra wijaya sari susanto setiawan hidayat kurniawan pratama santoso wibowo gunawan siregar nasution hutapea simanjuntak sitompul lubis harahap',
  ko:'kim lee park choi jung jeong kang cho yoon yun jang chang lim im han oh seo shin kwon hwang ahn an song ryu yoo hong jeon jun ko moon mun yang son bae baek huh heo nam noh roh minsu minjun jihoon seojun doyun siwoo yejun hajun jiho jiwon jieun seoyeon seoyun jiwoo hayoon minseo eunji sooyoung soojin hyejin yuna jimin taehyung jungkook hoseok namjoon seokjin yoongi',
  ja:'tanaka sato suzuki takahashi watanabe ito yamamoto nakamura kobayashi kato yoshida yamada sasaki yamaguchi matsumoto inoue kimura hayashi shimizu yamazaki mori abe ikeda hashimoto ishikawa ogawa okada goto hasegawa murakami kondo ishii saito sakamoto endo aoki fujii nishimura fukuda ota miura fujiwara okamoto matsuda nakagawa nakano harada ono tamura takeuchi kaneko wada nakayama ishida ueda morita hara shibata sakai kudo yokoyama miyazaki miyamoto uchida takagi taro ichiro jiro hiroshi takashi kenji yuki haruto sota yuto hinata riku kaito ren yamato sora hana yui aoi sakura himari mei rin yuna akari koharu mio emi yoko keiko yumiko naoko akiko tomoko hiroko kazuko michiko',
  zh:'wang li zhang liu chen yang huang zhao wu zhou xu sun ma zhu hu guo he gao lin luo zheng liang xie song tang han feng deng cao peng zeng xiao tian dong yuan pan cai jiang yu du ye cheng wei su lu ding ren shen yao jin xue jia xia fu fang zou xiong bai meng qin qiu hou jiang yin xiaoming wei jun hao yi ming hua jian ping lei jie tao bin bo chao gang qiang xin yong long fei lan mei ling hong fang yan xia na jing ting xiu juan qing xiaohong lili yuxuan zihan haoran yichen zixuan',
  ar:'mohammed muhammad mohamed ahmed ahmad ali omar umar hassan hussein hussain youssef yusuf ibrahim ismail khalid salim musa karim abdullah abdul abdel mahmoud mustafa hamza bilal tariq faisal saad nasser fahad sultan rashid saeed fatima fatma laila leila maryam mariam zainab aisha aysha amina salma yasmin nadia khadija huda noor nour rania layla sara hala dina rana alhassan alsaud almansour elsayed abdelaziz haddad khoury nasr saleh salah hamdan qasim jaber mansour aziz hamid habib',
  fa:'reza hossein abbas majid bahram hamid farhad nasser mehdi amir ali dariush kourosh cyrus babak arash kamran parviz shirin farideh leila parisa yasaman maryam sara niloufar golnar azadeh roya mahsa nasrin hosseini rahimi karimi amini nouri ahmadi mohammadi rezaei moradi hashemi jafari ghorbani sadeghi tehrani esfahani shirazi',
  hi:'anand ravi gopal nanda aditya vijay vishnu ashok vikram chandra pawan arjun karan rajan surya ramesh mahesh krishna vinay rahul rohit amit sunil anil sanjay raj raju rakesh suresh dinesh mukesh deepak manoj rajesh priya pooja neha anjali kavita kamala lata sita meera uma padma sunita anita rekha geeta asha lakshmi divya shreya sharma verma gupta kumar singh patel shah mehta desai joshi reddy rao nair iyer menon pillai das sen dutta bose chatterjee banerjee mukherjee agarwal jain yadav mishra pandey tiwari dubey chauhan thakur kapoor malhotra khanna chopra bhatt naidu',
  ur:'imran farooq hamid rashid naveed tariq usman zafar irfan nadeem shahid asif kamran waseem saima nasreen razia shabana rukhsana zahida tasleem firdous shireen sadia khan chaudhry chaudhary sheikh shaikh hussain malik rahman qazi mirza butt bhutto islam kabir afridi qureshi siddiqui ansari abbasi akhtar baig chughtai',
  ea:'abebe haile tesfaye getachew otieno kamau mwangi kipchoge ochola isaias yohannes mugo kibaki ngugi wainaina opeka ruto museveni kagame mbugua aster meseret tirunesh wanjiru akinyi nakato atieno zahra mercy wambui nyambura chebet jepchirchir gebre mekonnen kiprono mugabe nkata okon wamala abera desta kahinde mbaga nyerere odinga kenyatta kariuki njoroge omondi ochieng onyango wekesa kiplagat cheruiyot juma baraka amani neema zawadi rehema',
  wa:'kofi kwame kojo kwaku olu ade sanu yakubu chinedu chukwuemeka emeka obinna ikenna uche tunde femi segun bayo kayode babatunde oluwaseun ama akua adwoa abena akosua aminata fatou ngozi chioma adaeze amara funmilayo folake yetunde bisi adeyemi balogun okoro diallo sanogo okafor okonkwo nwosu eze obi adebayo ogunleye mensah asante boateng owusu osei traore keita toure coulibaly diop ndiaye fall sow ba',
};
const NAME_SUFFIXES=[ // ending, language, weight
  ['son','en',1.2],['ton','en',.8],['ford','en',1],['ley','en',1],['worth','en',1.4],['field','en',1],['ez','es',1.6],['az','es',.8],['ero','es',.8],['inho','pt',1.6],['eira','pt',1.4],['ao','pt',1.2],['oes','pt',1.2],
  ['eau','fr',1.6],['eux','fr',1.6],['ier','fr',1.2],['ault','fr',1.6],['ette','fr',1.4],['ini','it',1.6],['etti','it',1.6],['ucci','it',1.8],['elli','it',1.6],['one','it',.8],['ino','it',.8],['ese','it',1],
  ['mann','de',1.6],['berg','de',1.2],['stein','de',1.4],['ski','de',1.4],['wicz','de',1.8],['sson','de',1.6],['sen','de',1.2],['escu','de',1.8],['ovic','de',1.6],['ic','de',.6],['ova','ru',1.6],['ov','ru',1.6],['ev','ru',1.4],['eva','ru',1.4],['in','ru',.5],['enko','ru',1.6],['sky','ru',1],
  ['oglu','tr',2],['kaya','tr',1.4],['oglu','tr',2],['chai','th',1.6],['porn','th',1.6],['sak','th',1.2],['wong','th',.8],['akorn','th',1.6],
  ['moto','ja',1.6],['mura','ja',1.6],['yama','ja',1.6],['kawa','ja',1.6],['shi','ja',.8],['ko','ja',.6],['ro','ja',.6],['ta','ja',.3],
  ['adeh','fa',1.6],['ian','fa',.6],['pour','fa',1.6],['ullah','ur',1.4],['uddin','ur',1.6],['ani','hi',.6],['esh','hi',1.2],['endra','hi',1.6],['ajan','hi',1],['oye','wa',1.2],['wu','wa',1.2],['enge','ea',.8],
];
const NAME_INDEX=(()=>{const map=new Map();for(const [lang,list] of Object.entries(NAME_DICT))for(const word of new Set(list.split(' ')))if(word){(map.get(word)??map.set(word,[]).get(word)).push(lang);}return map;})();
const deaccent=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[đĐ]/g,'d').replace(/ı/g,'i').replace(/ł/g,'l').toLowerCase();
const savedPending=()=>save.pending?applyWish(loadPerson(save.pending.cards[0]),save.pending.wishId):null;
let pending;
const NAME_PACKS={past:['前世回忆包','测一测你的前世是谁'],namesake:['同名之缘包','随机找到一个历史上和你同名同姓的人']};
const CHINA_PROFILES=['chinaEarly','chinaImperial','chinaModern'];
const nameParts=key=>{const [m,w,f]=NAME_POOLS[key];return {given:new Set([...m,...w]),family:new Set(f)};};
const FAMOUS_BY_NAME=(()=>{let map=null;return key=>{if(!map){map=new Map();const norm=t=>String(t||'').normalize('NFKC').toLowerCase().replace(/[\s·•・.\-]/g,'');for(const row of HISTORICAL_ROWS){for(const n of [row[1],row[16]])if(n&&!map.has(norm(n)))map.set(norm(n),row[0]);}map.norm=norm;}return map.get(map.norm(key));};})();
const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const SHELF_WEIGHTS=[[30,'normal'],[12,'blue'],[6,'purple'],[2,'gold']];
const shelfKinds=shelf=>Object.keys(PACK_KINDS).filter(k=>PACK_KINDS[k].shelf===shelf);
const BASE_GIFT='base:1',BASE_GIFT_N=5,BASE_CD=5*60*1000;
const baseLeft=(m,now=gameNow())=>Math.max(0,(m.baseAt??0)+BASE_CD-now);
const MARKET_FREE='goldFamous:1';
const FREE_CLAIM_LABEL='免费领取<i class="entry-badge" aria-hidden="true">1</i>';
const giftSeal=(()=>{
  const M=0xffffffff,mul=Math.imul,rot=(x,r)=>(x<<r|x>>>32-r)>>>0;
  // key material is rebuilt at runtime from scattered pieces
  const seed=[0x3c6ef372^PX_W*0x01000193,0xa54ff53a+PX_H,(TOTAL%4294967291)>>>0,0x510e527f^ATTRIBUTES.length<<19,0x9b05688c-RARITIES.length*40503,0x1f83d9ab];
  const mix=(x,k)=>{x=(x^k)>>>0;x=mul(x^x>>>16,0x85ebca6b)>>>0;x=mul(x^x>>>13,0xc2b2ae35)>>>0;return (x^x>>>16)>>>0;};
  const keys=[];{let a=seed[0],b=seed[1];for(let i=0;i<40;i++){a=mix(a+seed[i%6]>>>0,b^i*0x9e3779b9);b=rot(mix(b^seed[(i+3)%6],a),7);keys.push((a^b)>>>0);}}
  const round=(x,i)=>mix(mix(x,keys[i])+rot(x,i%13+3)>>>0,keys[i+16]);
  const crypt=(hi,lo,back)=>{for(let n=0;n<16;n++){const i=back?15-n:n;if(back){const t=hi;hi=(lo^round(hi,i))>>>0;lo=t;}else{const t=lo;lo=(hi^round(lo,i))>>>0;hi=t;}}return [hi,lo];};
  const tag=(hi,lo)=>{let a=keys[32],b=keys[33],c=keys[34];for(let i=0;i<5;i++){a=mix(a+hi>>>0,keys[35+i]);b=mix(b^lo,a);c=mix(c+rot(a,11)>>>0,b);hi=rot(hi,9)^c;lo=(lo+b)>>>0;}return [a^c,b];};
  const mask=(t0,t1)=>[mix(t0,keys[20]^t1),mix(t1,keys[21]+t0>>>0)];
  const ALPHA='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  // 125 bits: 64 of sealed card, 61 of proof
  function encode(id,age,wish){
    const v=BigInt(id-1)|BigInt(age)<<37n|BigInt(wish)<<48n|5n<<61n;
    let [hi,lo]=crypt(Number(v>>32n),Number(v&0xffffffffn),false);
    let [t0,t1]=tag(hi,lo);t0=(t0&0x1fffffff)>>>0;
    const [m0,m1]=mask(t0,t1);hi=(hi^m0)>>>0;lo=(lo^m1)>>>0;
    let all=BigInt(hi)<<93n|BigInt(lo)<<61n|BigInt(t0)<<32n|BigInt(t1),out='';
    for(let i=0;i<25;i++){out=ALPHA[Number(all&31n)]+out;all>>=5n;}
    return out.replace(/(.{5})(?=.)/g,'$1-');
  }
  function decode(text){
    const clean=String(text).toUpperCase().replace(/O/g,'0').replace(/[^0-9A-Z]/g,'').replace(/0/g,'Q').replace(/1/g,'J').replace(/I/g,'J');
    if(clean.length!==25)return null;
    let all=0n;for(const ch of clean){const k=ALPHA.indexOf(ch);if(k<0)return null;all=all<<5n|BigInt(k);}
    const t1=Number(all&0xffffffffn),t0=Number(all>>32n&0x1fffffffn);let lo=Number(all>>61n&0xffffffffn),hi=Number(all>>93n&0xffffffffn);
    const [m0,m1]=mask(t0,t1);hi=(hi^m0)>>>0;lo=(lo^m1)>>>0;
    const [c0,c1]=tag(hi,lo);if((c0&0x1fffffff)>>>0!==t0||c1>>>0!==t1)return null;
    const [ph,pl]=crypt(hi,lo,true),v=BigInt(ph)<<32n|BigInt(pl);
    if(v>>61n!==5n)return null;
    const id=Number(v&(1n<<37n)-1n)+1,age=Number(v>>37n&2047n),wish=Number(v>>48n&8191n);
    if(!supportedPersonId(id)||wish>=WISH_BY_ID.length)return null;
    return {id,age,wish};
  }
  const bits=code=>{let all=0n;for(const ch of code.replace(/-/g,''))all=all<<5n|BigInt(ALPHA.indexOf(ch));const out=[];for(let i=124;i>=0;i--)out.push(Number(all>>BigInt(i)&1n));return out;};
  const fromBits=list=>{let all=0n;for(const b of list)all=all<<1n|BigInt(b);let out='';for(let i=0;i<25;i++){out=ALPHA[Number(all&31n)]+out;all>>=5n;}return out;};
  return {encode,decode,bits,fromBits};
})();
const GIFT_DAILY_LIMIT=3;
const giftToday=()=>{
  const hosted=settlementTime===undefined&&drawMode()!=='local';
  const day=settlementTime!==undefined||hosted?settlementWallTime(settlementTime??drawNow()).slice(0,10):dayKey();
  if(save.giftDay?.day===day)return save.giftDay;
  const fresh={day,count:0};
  if(!hosted)save.giftDay=fresh;
  return fresh;
};
const CHEST_ODDS=[['base',60],['normal',20],['blue',10],['purple',5],['gold',5]];
const TROPHY_ERAS=[-1000,500,1500,1900];
const tn=key=>save.trophy.n[key]??0;
const TW=0,TB=1,TP=2,TO=3,TX=4;
const attrTrack=(id,i,name,steps)=>({id,name,goal:n=>`拥有 ${n} 张${ATTRIBUTES[i].name}达到 R 的卡`,steps,value:s=>s.attr[i]});
const TROPHY_TRACKS=[
  {id:'open',name:'开包',goal:n=>`开启 ${n} 包`,steps:[[50,TW],[300,TB],[1000,TP],[2500,TO],[3600,TX]],value:s=>save.draws},
  {id:'cards',name:'收藏',goal:n=>`拥有 ${n} 张卡`,steps:[[50,TW],[300,TB],[1000,TP],[2500,TO],[3600,TX]],value:s=>save.keys.length},
  {id:'level',name:'等级',goal:n=>`升到 ${n} 级`,steps:[[10,TW],[30,TB],[80,TP],[110,TO],[160,TX]],value:s=>settlementTime===undefined?levelShown.lv:save.level.lv},
  {id:'r',name:'R',goal:n=>`拥有 ${n} 张 R`,steps:[[10,TW],[100,TB],[300,TP],[800,TO],[1200,TX]],value:s=>s.tiers[1]},
  {id:'sr',name:'SR',goal:n=>`拥有 ${n} 张 SR`,steps:[[1,TW],[20,TB],[80,TP],[250,TO],[350,TX]],value:s=>s.tiers[2]},
  {id:'ssr',name:'SSR',goal:n=>`拥有 ${n} 张 SSR`,steps:[[1,TB],[5,TP],[15,TO],[25,TX]],value:s=>s.tiers[3]},
  {id:'ur',name:'UR',goal:n=>`拥有 ${n} 张 UR`,steps:[[1,TP],[3,TO],[6,TX]],value:s=>s.tiers[4]},
  {id:'rainbow',name:'全家福',goal:n=>`集齐 ${n} 种稀有度`,steps:[[5,TP]],value:s=>s.tiers.filter(Boolean).length},
  {id:'places',name:'环游',goal:n=>`收集 ${n} 个地区的人`,steps:[[20,TW],[40,TB],[55,TP],[63,TO],[66,TX]],value:s=>s.places},
  {id:'home',name:'同乡会',goal:n=>`同一个地区收集 ${n} 人`,steps:[[30,TW],[100,TB],[250,TP],[450,TO],[500,TX]],value:s=>s.placeMax},
  {id:'eras',name:'穿越',goal:n=>`五个时代各收集 ${n} 人`,steps:[[10,TW],[50,TB],[150,TP],[350,TO],[480,TX]],value:s=>s.eraMin},
  {id:'old',name:'上古',goal:n=>`收集 ${n} 个公元前 5000 年以前出生的人`,steps:[[10,TW],[50,TB],[150,TP],[400,TO],[480,TX]],value:s=>s.old},
  {id:'now',name:'同时代',goal:n=>`收集 ${n} 个 1950 年以后出生的人`,steps:[[10,TW],[40,TB],[120,TP],[300,TO],[350,TX]],value:s=>s.now},
  {id:'roles',name:'百业',goal:n=>`收集 ${n} 种职业`,steps:[[40,TW],[80,TB],[110,TP],[135,TO],[145,TX]],value:s=>s.roles},
  {id:'elders',name:'长寿',goal:n=>`收集 ${n} 位活过 80 岁的人`,steps:[[5,TW],[20,TB],[60,TP],[150,TO],[180,TX]],value:s=>s.elders},
  {id:'century',name:'百岁',goal:n=>`收集 ${n} 位活过 100 岁的人`,steps:[[1,TP],[3,TO],[5,TX]],value:s=>s.century},
  {id:'babies',name:'襁褓',goal:n=>`收集 ${n} 个不满 1 岁的人`,steps:[[30,TW],[150,TB],[500,TP],[1200,TO],[1500,TX]],value:s=>s.babies},
  {id:'talents',name:'博学',goal:n=>`收集 ${n} 种不同的天赋`,steps:[[60,TW],[120,TB],[170,TP],[200,TO],[212,TX]],value:s=>s.talents},
  {id:'gifted',name:'多才',goal:n=>`拥有 ${n} 张带 3 个以上天赋的卡`,steps:[[10,TW],[60,TB],[250,TP],[700,TO],[900,TX]],value:s=>s.gifted},
  {id:'genius',name:'天纵',goal:n=>`拥有 ${n} 个 SSR 以上的天赋`,steps:[[1,TB],[5,TP],[12,TO],[15,TX]],value:s=>s.genius},
  {id:'peak',name:'极致',goal:n=>`拥有 ${n} 张单项属性达到 SSR 的卡`,steps:[[1,TB],[10,TP],[40,TO],[60,TX]],value:s=>s.peak},
  {id:'hex',name:'六边形',goal:n=>`拥有 ${n} 张六项属性都不低于 60 的卡`,steps:[[1,TB],[10,TP],[40,TO],[70,TX]],value:s=>s.hex},
  attrTrack('body',0,'强健',[[20,TW],[100,TB],[300,TP],[800,TO],[1200,TX]]),attrTrack('mind',1,'聪慧',[[20,TW],[100,TB],[300,TP],[800,TO],[1200,TX]]),
  attrTrack('joy',2,'喜乐',[[20,TW],[100,TB],[250,TP],[700,TO],[960,TX]]),attrTrack('fame',3,'闻名',[[1,TB],[3,TP],[8,TO],[12,TX]]),
  attrTrack('looks',4,'俊美',[[10,TW],[60,TB],[200,TP],[500,TO],[720,TX]]),attrTrack('luck',5,'幸运',[[5,TW],[20,TB],[60,TP],[150,TO],[210,TX]]),
  {id:'kinds',name:'尝鲜',goal:n=>`开过 ${n} 种卡包`,steps:[[3,TW],[10,TB],[25,TP],[40,TO],[55,TX]],value:s=>save.trophy.kinds.length},
  {id:'ten',name:'豪气',goal:n=>`开启 ${n} 个 10 张的卡包`,steps:[[1,TB],[5,TP],[20,TO],[30,TX]],value:s=>tn('ten')},
  {id:'gold',name:'淘金',goal:n=>`开启 ${n} 个黄金包`,steps:[[1,TW],[5,TB],[15,TP],[30,TO],[36,TX]],value:s=>tn('gold')},
  {id:'blue',name:'识货',goal:n=>`开启 ${n} 个稀有类卡包`,steps:[[3,TW],[15,TB],[50,TP],[120,TO],[150,TX]],value:s=>tn('blue')},
  {id:'twin',name:'双喜',goal:n=>`${n} 次在一包里开出 2 张以上 SR`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>tn('twin')},
  {id:'hot',name:'欧气',goal:n=>`连续 ${n} 包都开出 R 以上`,steps:[[3,TW],[5,TB],[7,TP],[9,TO],[10,TX]],value:s=>tn('hotMax')},
  {id:'dry',name:'非酋',goal:n=>`连续 ${n} 包只开出 N`,steps:[[8,TB],[12,TP],[15,TO],[16,TX]],value:s=>tn('dryMax')},
  {id:'night',name:'夜猫子',goal:n=>`在凌晨 0–5 点开启 ${n} 包`,steps:[[1,TB],[20,TP],[60,TO],[90,TX]],value:s=>tn('night')},
  {id:'dawn',name:'早起',goal:n=>`在清晨 5–8 点开启 ${n} 包`,steps:[[1,TB],[20,TP],[60,TO],[90,TX]],value:s=>tn('dawn')},
  {id:'streak',name:'常来',goal:n=>`连续 ${n} 天开包`,steps:[[2,TW],[4,TB],[7,TP],[14,TO],[20,TX]],value:s=>tn('streak')},
  {id:'market',name:'常客',goal:n=>`在市场领取 ${n} 包`,steps:[[10,TW],[40,TB],[100,TP],[250,TO],[300,TX]],value:s=>tn('market')},
  {id:'refresh',retired:true,name:'挑剔',goal:n=>`刷新货架 ${n} 次`,steps:[[5,TW],[20,TB],[60,TP],[150,TO],[180,TX]],value:s=>tn('refresh')},
  {id:'past',name:'前世',goal:n=>`回忆起 ${n} 个前世`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>Object.keys(save.pastLives??{}).length},
  {id:'namesake',name:'同名',goal:n=>`找到 ${n} 个同名的人`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>Object.keys(save.nameOverrides??{}).length},
  {id:'fav',name:'心头好',goal:n=>`收藏 ${n} 张卡`,steps:[[5,TW],[20,TB],[50,TP],[100,TO],[120,TX]],value:s=>save.favorites.length},
  {id:'shares',name:'分享',goal:n=>`分享 ${n} 次卡片`,steps:[[1,TW],[5,TB],[20,TP],[50,TO],[60,TX]],value:s=>tn('shares')},
  {id:'gifts',name:'礼物',goal:n=>`领取 ${n} 份礼物`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>tn('gifts')},
  {id:'ads',retired:true,name:'支持',goal:n=>`${n} 次`,steps:[[3,TW],[10,TB],[30,TP],[80,TO],[120,TX]],value:s=>tn('ads')},
  {id:'total',name:'奖杯',goal:n=>`获得 ${n} 个奖杯`,steps:[[20,TW],[50,TB],[90,TP],[140,TO],[190,TX]],value:s=>s.total},
];
const stepGoal=(track,k)=>track.steps[k][0],stepGrade=(track,k)=>k<0?-1:track.steps[k][1];
const trophyMemo=new Map();
let trophyAgg=null;
const canBatchOpenPack=key=>validPackKey(key)&&!NAME_PACKS[key.split(':')[0]];
let settlementTime;
const gameNow=()=>settlementTime??Date.now();
const isNamesakeCard=key=>Object.hasOwn(save.nameOverrides,key);
const SHELF_INTERVAL=15*60*1000;
const shelfSlot=now=>Math.floor(now/SHELF_INTERVAL);
const slotKey=now=>'15m#'+shelfSlot(now);
const goldTaken=m=>save.level.lv<goldNeed(m);
let settlementLang;
const shanghaiClock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai',dateStyle:'short',timeStyle:'short'});
const settlementWallTime=now=>shanghaiClock.format(now);
const shelfOf=key=>packKind(key).shelf??'normal';
const isGifted=key=>(save.gifted??[]).includes(key);
const NATION_TL={
  CN:[[-3300,'新石器时代'],[-2070,'夏代'],[-1600,'商代'],[-1046,'西周'],[-770,'东周'],[-221,'秦代'],[-206,'西汉'],[9,'新朝'],[25,'东汉'],[220,'三国时期'],[280,'西晋'],[317,'东晋十六国'],[420,'南北朝'],[589,'隋代'],[618,'唐代'],[907,'五代十国'],[960,'宋代'],[1279,'元代'],[1368,'明代'],[1644,'清代'],[1912,'民国时期'],[1949,'现代']],
  JP:[[-14000,'绳文时代'],[-300,'弥生时代'],[250,'古坟时代'],[592,'飞鸟时代'],[710,'奈良时代'],[794,'平安时代'],[1185,'镰仓时代'],[1336,'室町时代'],[1573,'安土桃山时代'],[1603,'江户时代'],[1868,'明治时代'],[1912,'大正时代'],[1926,'昭和时代'],[1989,'平成时代'],[2019,'令和时代']],
  KR:[[-1000,'古朝鲜时期'],[-57,'三国时代'],[668,'统一新罗时期'],[918,'高丽'],[1392,'朝鲜王朝'],[1897,'大韩帝国'],[1910,'日本殖民时期'],[1945,'现代']],
  VN:[[-3300,'新石器时代'],[-2000,'文郎国时期'],[-111,'北属时期'],[939,'吴朝与前黎朝'],[1009,'李朝'],[1225,'陈朝'],[1428,'后黎朝'],[1802,'阮朝'],[1887,'法属时期'],[1945,'现代']],
  MM:[[-3300,'新石器时代'],[-1000,'青铜时代'],[-200,'骠国时期'],[849,'蒲甘王朝'],[1287,'诸王国时期'],[1510,'东吁王朝'],[1752,'贡榜王朝'],[1885,'英属时期'],[1948,'现代']],
  KH:[[-3300,'新石器时代'],[-1000,'青铜时代'],[100,'扶南时期'],[550,'真腊时期'],[802,'吴哥王朝'],[1431,'后吴哥时期'],[1863,'法属时期'],[1953,'现代']],
  LA:[[-3300,'新石器时代'],[-1000,'青铜时代'],[1353,'澜沧王国'],[1707,'诸王国时期'],[1893,'法属时期'],[1953,'现代']],
  TH:[[-3300,'新石器时代'],[-1500,'班清文化时期'],[650,'堕罗钵底时期'],[1238,'素可泰王朝'],[1351,'阿瑜陀耶王朝'],[1767,'吞武里王朝'],[1782,'曼谷王朝'],[1932,'现代']],
  PH:[[1565,'西班牙殖民时期'],[1898,'美国殖民时期'],[1946,'现代']],
  ID:[[-3300,'新石器时代'],[-500,'东山文化时期'],[650,'室利佛逝时期'],[1293,'满者伯夷时期'],[1500,'苏丹国时期'],[1800,'荷属时期'],[1945,'现代']],
  MY:[[-3300,'新石器时代'],[-500,'东山文化时期'],[650,'室利佛逝时期'],[1400,'马六甲苏丹国'],[1511,'葡荷殖民时期'],[1824,'英属时期'],[1957,'现代']],
  UG:[[-3300,'新石器时代'],[-500,'铁器时代'],[1300,'诸王国时期'],[1894,'英国保护国时期'],[1962,'现代']],
  TZ:[[-3300,'新石器时代'],[-500,'铁器时代'],[900,'斯瓦希里城邦时期'],[1500,'葡萄牙与阿曼时期'],[1885,'德属时期'],[1919,'英国托管时期'],[1961,'现代']],
  RW:[[-3300,'新石器时代'],[-500,'铁器时代'],[1500,'卢旺达王国'],[1897,'殖民时期'],[1962,'现代']],BI:[[-3300,'新石器时代'],[-500,'铁器时代'],[1680,'布隆迪王国'],[1897,'殖民时期'],[1962,'现代']],
  KE:[[-3300,'新石器时代'],[-500,'铁器时代'],[900,'斯瓦希里城邦时期'],[1500,'葡萄牙与阿曼时期'],[1895,'英属时期'],[1963,'现代']],
  ET:[[-3300,'新石器时代'],[-980,'达蒙特王国'],[100,'阿克苏姆王国'],[960,'扎格维王朝'],[1270,'所罗门王朝'],[1769,'王子时代'],[1855,'埃塞俄比亚帝国'],[1974,'现代']],
  TR:[[-3300,'青铜时代'],[-1650,'赫梯时期'],[-1180,'诸国时期'],[-550,'波斯统治时期'],[-334,'希腊化时期'],[-133,'罗马时期'],[395,'拜占庭时期'],[1071,'塞尔柱时期'],[1299,'奥斯曼帝国'],[1923,'现代']],
  EG:[[-3300,'前王朝时期'],[-3100,'早王朝'],[-2686,'古王国'],[-2125,'第一中间期'],[-2055,'中王国'],[-1773,'第二中间期'],[-1550,'新王国'],[-1069,'第三中间期'],[-664,'后期王朝'],[-332,'希腊化时期'],[-305,'托勒密王朝'],[-30,'罗马统治时期'],[395,'拜占庭时期'],[642,'早期伊斯兰时期'],[969,'法蒂玛王朝'],[1171,'阿尤布王朝'],[1250,'马穆鲁克王朝'],[1517,'奥斯曼统治时期'],[1867,'赫迪夫时期'],[1922,'埃及王国'],[1953,'现代']],
  SD:[[-3300,'新石器时代'],[-2500,'库施王国'],[350,'努比亚诸王国'],[1504,'芬吉苏丹国'],[1821,'奥斯曼-埃及统治时期'],[1899,'英埃共管时期'],[1956,'现代']],
  MA:[[-800,'迦太基与毛里塔尼亚时期'],[40,'罗马时期'],[700,'早期伊斯兰时期'],[1040,'穆拉比特王朝'],[1147,'穆瓦希德王朝'],[1244,'马林王朝'],[1549,'萨阿德王朝'],[1631,'阿拉维王朝'],[1912,'法国保护国时期'],[1956,'现代']],
  DZ:[[-800,'努米底亚时期'],[-46,'罗马时期'],[700,'早期伊斯兰时期'],[1050,'柏柏尔诸王朝'],[1516,'奥斯曼统治时期'],[1830,'法属时期'],[1962,'现代']],
  TN:[[-814,'迦太基时期'],[-146,'罗马时期'],[700,'早期伊斯兰时期'],[909,'法蒂玛与齐里时期'],[1229,'哈夫斯王朝'],[1574,'奥斯曼统治时期'],[1881,'法国保护国时期'],[1956,'现代']],
  LY:[[-630,'昔兰尼时期'],[-74,'罗马时期'],[700,'早期伊斯兰时期'],[1551,'奥斯曼统治时期'],[1911,'意属时期'],[1951,'现代']],
  IN:[[-3300,'新石器时代'],[-2600,'印度河文明'],[-1500,'吠陀时期'],[-600,'列国时期'],[-322,'孔雀王朝'],[-185,'诸王国时期'],[320,'笈多王朝'],[550,'诸王国时期'],[1206,'德里苏丹国'],[1526,'莫卧儿帝国'],[1858,'英属时期'],[1947,'现代']],
  INS:[[-300,'桑伽姆时期'],[600,'帕拉瓦与朱罗时期'],[1336,'维查耶那加尔帝国'],[1650,'诸邦时期'],[1800,'英属时期'],[1947,'现代']],
  IND:[[-3300,'新石器时代'],[-1000,'铁器时代'],[-230,'萨塔瓦哈纳王朝'],[250,'诸王国时期'],[1347,'巴赫曼尼苏丹国'],[1527,'德干苏丹国时期'],[1674,'马拉塔帝国'],[1818,'英属时期'],[1947,'现代']],
  PK:[[-2600,'印度河文明'],[-1900,'印度河文明晚期'],[-1500,'吠陀时期'],[-518,'波斯统治时期'],[-326,'希腊化时期'],[-322,'孔雀王朝'],[-180,'印度-希腊时期'],[30,'贵霜帝国'],[375,'诸王国时期'],[712,'早期伊斯兰时期'],[1206,'德里苏丹国'],[1526,'莫卧儿帝国'],[1799,'锡克帝国'],[1849,'英属时期'],[1947,'现代']],
  BD:[[-300,'孔雀王朝'],[750,'波罗王朝'],[1204,'孟加拉苏丹国'],[1576,'莫卧儿帝国'],[1757,'英属时期'],[1947,'东巴基斯坦时期'],[1971,'现代']],
  NP:[[400,'李查维王朝'],[1200,'马拉王朝'],[1768,'沙阿王朝'],[2008,'现代']],
  LK:[[-377,'阿努拉德普勒王国'],[1017,'波隆纳鲁沃王国'],[1232,'诸王国时期'],[1505,'葡荷殖民时期'],[1796,'英属时期'],[1948,'现代']],
  AU:[[-60000,'原住民时期'],[1788,'英国殖民时期'],[1901,'现代']],NZ:[[1250,'毛利时期'],[1840,'英国殖民时期'],[1907,'现代']],POLY:[[900,'酋邦时期'],[1840,'殖民时期'],[1960,'现代']],
  GB:[[-800,'铁器时代'],[43,'罗马统治时期'],[410,'盎格鲁-撒克逊时期'],[1066,'诺曼与金雀花王朝'],[1485,'都铎王朝'],[1603,'斯图亚特王朝'],[1714,'乔治时代'],[1837,'维多利亚时代'],[1901,'爱德华时代'],[1914,'现代']],
  IE:[[400,'早期基督教时期'],[795,'维京时期'],[1169,'诺曼时期'],[1541,'爱尔兰王国'],[1801,'联合王国时期'],[1922,'现代']],
  RU:[[500,'东斯拉夫部落时期'],[862,'基辅罗斯'],[1240,'蒙古统治时期'],[1480,'莫斯科大公国'],[1547,'沙皇俄国'],[1721,'俄罗斯帝国'],[1917,'苏联时期'],[1991,'现代']],
  UA:[[500,'东斯拉夫部落时期'],[882,'基辅罗斯'],[1240,'蒙古统治时期'],[1362,'立陶宛与波兰统治时期'],[1648,'哥萨克国'],[1764,'俄罗斯帝国时期'],[1922,'苏联时期'],[1991,'现代']],
  BY:[[500,'东斯拉夫部落时期'],[882,'基辅罗斯'],[1240,'立陶宛大公国'],[1569,'波兰-立陶宛联邦'],[1795,'俄罗斯帝国时期'],[1922,'苏联时期'],[1991,'现代']],
  DE:[[500,'法兰克王国'],[962,'神圣罗马帝国'],[1806,'德意志诸邦'],[1871,'德意志帝国'],[1918,'魏玛共和国'],[1933,'纳粹时期'],[1945,'现代']],
  PL:[[500,'西斯拉夫部落时期'],[966,'皮雅斯特王朝'],[1386,'雅盖隆王朝'],[1569,'波兰-立陶宛联邦'],[1795,'瓜分时期'],[1918,'第二共和国'],[1939,'二战占领时期'],[1945,'现代']],
  CZ:[[500,'斯拉夫部落时期'],[870,'波希米亚公国'],[1198,'波希米亚王国'],[1526,'哈布斯堡统治时期'],[1918,'捷克斯洛伐克'],[1993,'现代']],
  AT:[[500,'中世纪早期'],[976,'奥地利边疆区'],[1282,'哈布斯堡时期'],[1804,'奥地利帝国'],[1867,'奥匈帝国'],[1918,'现代']],
  HU:[[500,'阿瓦尔汗国'],[895,'马扎尔部落时期'],[1000,'匈牙利王国'],[1526,'奥斯曼与哈布斯堡时期'],[1867,'奥匈帝国'],[1918,'现代']],
  RO:[[500,'中世纪早期'],[1330,'瓦拉几亚与摩尔达维亚'],[1859,'联合公国'],[1881,'罗马尼亚王国'],[1947,'现代']],
  RS:[[500,'斯拉夫部落时期'],[1166,'塞尔维亚王国'],[1459,'奥斯曼统治时期'],[1815,'塞尔维亚公国'],[1918,'南斯拉夫时期'],[2006,'现代']],
  SK:[[500,'中世纪早期'],[1000,'匈牙利王国时期'],[1918,'捷克斯洛伐克'],[1993,'现代']],
  NL:[[500,'法兰克王国'],[962,'神圣罗马帝国时期'],[1581,'荷兰共和国'],[1795,'法国统治时期'],[1815,'荷兰王国'],[1945,'现代']],
  CH:[[500,'法兰克王国'],[1291,'旧瑞士邦联'],[1798,'海尔维第共和国'],[1848,'现代']],
  ES:[[-218,'罗马统治时期'],[418,'西哥特王国'],[711,'安达卢斯时期'],[1479,'西班牙王国'],[1700,'波旁王朝'],[1931,'第二共和国'],[1939,'佛朗哥时期'],[1975,'现代']],
  PT:[[-218,'罗马统治时期'],[418,'西哥特王国'],[711,'安达卢斯时期'],[1139,'葡萄牙王国'],[1910,'第一共和国'],[1933,'新国家时期'],[1974,'现代']],
  GR:[[-3200,'爱琴海青铜时代'],[-1600,'迈锡尼时期'],[-1100,'黑暗时代'],[-800,'古风时期'],[-480,'古典时期'],[-323,'希腊化时期'],[-146,'罗马统治时期'],[395,'拜占庭时期'],[1453,'奥斯曼统治时期'],[1830,'希腊王国'],[1974,'现代']],
  BG:[[-3200,'青铜时代'],[-1000,'色雷斯时期'],[46,'罗马统治时期'],[395,'拜占庭时期'],[681,'第一保加利亚帝国'],[1185,'第二保加利亚帝国'],[1396,'奥斯曼统治时期'],[1878,'保加利亚公国'],[1946,'现代']],
  AL:[[-3200,'青铜时代'],[-1000,'伊利里亚时期'],[-168,'罗马统治时期'],[395,'拜占庭时期'],[1479,'奥斯曼统治时期'],[1912,'现代']],
  IT:[[-3200,'青铜时代'],[-900,'伊特鲁里亚时期'],[-509,'罗马共和国'],[-27,'罗马帝国'],[476,'中世纪早期'],[1000,'城邦时期'],[1350,'文艺复兴时期'],[1559,'外国统治时期'],[1861,'意大利王国'],[1922,'法西斯时期'],[1946,'现代']],
  FR:[[-600,'高卢时期'],[-50,'罗马高卢'],[481,'墨洛温王朝'],[751,'加洛林王朝'],[987,'卡佩王朝'],[1328,'瓦卢瓦王朝'],[1589,'波旁王朝'],[1789,'大革命时期'],[1804,'第一帝国'],[1815,'复辟时期'],[1848,'第二共和国与第二帝国'],[1870,'第三共和国'],[1940,'二战时期'],[1946,'现代']],
  MX:[[-3300,'古代期'],[-2000,'前古典期'],[250,'古典期'],[900,'后古典期'],[1428,'阿兹特克帝国'],[1521,'新西班牙时期'],[1821,'独立初期'],[1876,'波菲里奥时期'],[1910,'墨西哥革命时期'],[1920,'现代']],
  CAM:[[-3300,'古代期'],[-2000,'前古典期'],[250,'玛雅古典期'],[900,'玛雅后古典期'],[1524,'西班牙殖民时期'],[1821,'独立时期'],[1950,'现代']],
  CU:[[1511,'西班牙殖民时期'],[1902,'共和国时期'],[1959,'现代']],HT:[[1492,'殖民时期'],[1804,'独立时期'],[1950,'现代']],DO:[[1492,'西班牙殖民时期'],[1844,'独立时期'],[1950,'现代']],JM:[[1494,'西班牙殖民时期'],[1655,'英国殖民时期'],[1962,'现代']],
  US:[[1607,'殖民地时期'],[1776,'建国初期'],[1861,'内战与重建时期'],[1877,'镀金时代'],[1917,'现代']],
  NAM:[[-8000,'古代期'],[-1000,'林地期'],[800,'密西西比时期']],
  CA:[[1608,'新法兰西时期'],[1763,'英属北美时期'],[1867,'加拿大自治领'],[1931,'现代']],
  BR:[[1500,'葡萄牙殖民时期'],[1822,'巴西帝国'],[1889,'旧共和国'],[1930,'瓦加斯时期'],[1946,'现代']],
  PE:[[-3300,'前陶器时期'],[-3000,'卡拉尔时期'],[-900,'查文时期'],[-200,'纳斯卡与莫切时期'],[600,'瓦里帝国'],[1000,'奇穆时期'],[1438,'印加帝国'],[1532,'西班牙殖民时期'],[1821,'共和国时期'],[1950,'现代']],
  BO:[[-3300,'古代期'],[-1500,'早期村落时期'],[500,'蒂瓦纳库时期'],[1000,'艾马拉诸国时期'],[1450,'印加帝国'],[1538,'西班牙殖民时期'],[1825,'共和国时期'],[1950,'现代']],
  EC:[[-3500,'瓦尔迪维亚时期'],[1460,'印加帝国'],[1534,'西班牙殖民时期'],[1830,'共和国时期'],[1950,'现代']],
  CO:[[-3300,'古代期'],[600,'穆伊斯卡时期'],[1538,'西班牙殖民时期'],[1819,'共和国时期'],[1950,'现代']],CL:[[-3300,'古代期'],[1000,'马普切时期'],[1541,'西班牙殖民时期'],[1818,'共和国时期'],[1950,'现代']],
  IQ:[[-3300,'乌鲁克时期'],[-2900,'苏美尔早王朝'],[-2334,'阿卡德帝国'],[-2112,'乌尔第三王朝'],[-1894,'古巴比伦'],[-1595,'加喜特巴比伦'],[-911,'新亚述帝国'],[-626,'新巴比伦'],[-539,'波斯统治时期'],[-331,'希腊化时期'],[-141,'安息与萨珊统治时期'],[637,'早期伊斯兰时期'],[750,'阿拔斯王朝'],[1258,'蒙古统治时期'],[1534,'奥斯曼统治时期'],[1921,'伊拉克王国'],[1958,'现代']],
  SY:[[-3300,'青铜时代'],[-2500,'埃布拉时期'],[-1200,'阿拉姆诸国时期'],[-539,'波斯统治时期'],[-312,'塞琉古王国'],[-64,'罗马统治时期'],[395,'拜占庭时期'],[634,'早期伊斯兰时期'],[661,'倭马亚王朝'],[750,'阿拔斯时期'],[1098,'十字军与阿尤布时期'],[1260,'马穆鲁克时期'],[1516,'奥斯曼统治时期'],[1920,'法国托管时期'],[1946,'现代']],
  LB:[[-3300,'青铜时代'],[-3000,'腓尼基时期'],[-539,'波斯统治时期'],[-64,'罗马统治时期'],[395,'拜占庭时期'],[636,'早期伊斯兰时期'],[1516,'奥斯曼统治时期'],[1920,'法国托管时期'],[1943,'现代']],
  JO:[[-312,'纳巴泰时期'],[106,'罗马统治时期'],[395,'拜占庭时期'],[636,'早期伊斯兰时期'],[1516,'奥斯曼统治时期'],[1921,'外约旦时期'],[1946,'现代']],
  PS:[[-312,'希腊化时期'],[-63,'罗马统治时期'],[395,'拜占庭时期'],[636,'早期伊斯兰时期'],[1099,'十字军时期'],[1260,'马穆鲁克时期'],[1516,'奥斯曼统治时期'],[1920,'英国托管时期'],[1948,'现代']],IL:[[1948,'现代']],
  SA:[[632,'正统哈里发时期'],[661,'倭马亚与阿拔斯时期'],[1258,'诸埃米尔国时期'],[1517,'奥斯曼统治时期'],[1744,'沙特诸国时期'],[1932,'现代']],
  YE:[[632,'早期伊斯兰时期'],[897,'栽德伊玛目时期'],[1538,'奥斯曼统治时期'],[1918,'也门王国'],[1962,'现代']],
  OM:[[632,'早期伊斯兰时期'],[1507,'葡萄牙统治时期'],[1650,'亚鲁巴王朝'],[1744,'赛义德王朝'],[1970,'现代']],
  IR:[[-1000,'米底时期'],[-550,'阿契美尼德帝国'],[-330,'希腊化时期'],[-247,'安息帝国'],[224,'萨珊帝国'],[651,'早期伊斯兰时期'],[1037,'塞尔柱帝国'],[1256,'伊儿汗国'],[1501,'萨非王朝'],[1736,'阿夫沙尔与赞德时期'],[1789,'恺加王朝'],[1925,'巴列维王朝'],[1979,'现代']],
  AF:[[-550,'波斯统治时期'],[-330,'希腊化时期'],[30,'贵霜帝国'],[650,'诸王国时期'],[977,'伽色尼王朝'],[1219,'蒙古统治时期'],[1747,'杜兰尼帝国'],[1919,'现代']],
  NG:[[-3300,'新石器时代'],[-1000,'诺克文化时期'],[700,'诸王国时期'],[1450,'贝宁与奥约王国'],[1804,'索科托哈里发国'],[1900,'英国殖民时期'],[1960,'现代']],
  GH:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1200,'阿肯诸国时期'],[1701,'阿散蒂帝国'],[1874,'英国殖民时期'],[1957,'现代']],
  CI:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1700,'孔王国'],[1893,'法国殖民时期'],[1960,'现代']],BJ:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1600,'达荷美王国'],[1894,'法国殖民时期'],[1960,'现代']],
  ML:[[-3300,'新石器时代'],[-1000,'铁器时代'],[-250,'杰内-杰诺时期'],[700,'加纳帝国'],[1235,'马里帝国'],[1464,'桑海帝国'],[1591,'诸王国时期'],[1892,'法国殖民时期'],[1960,'现代']],
  NE:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1000,'卡奈姆与豪萨诸国'],[1500,'桑海与豪萨诸国'],[1900,'法国殖民时期'],[1960,'现代']],
  BF:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1100,'莫西王国'],[1896,'法国殖民时期'],[1960,'现代']],SN:[[-3300,'新石器时代'],[-1000,'铁器时代'],[1350,'若洛夫帝国'],[1549,'沃洛夫诸王国'],[1850,'法国殖民时期'],[1960,'现代']],
};
const PREHISTORY=year=>year<-10000?'旧石器时代':'新石器时代';
const NATION_ALIAS={TW:'CN',HK:'CN',MO:'CN',KP:'KR'};
Object.assign(NATION_TL,{
  SE:[[793,'维京时代'],[1050,'瑞典王国早期'],[1397,'卡尔马联合'],[1523,'瓦萨王朝'],[1611,'瑞典帝国时期'],[1721,'自由时代'],[1772,'古斯塔夫时代'],[1809,'近代'],[1945,'现代']],
  NO:[[793,'维京时代'],[1050,'挪威王国'],[1397,'卡尔马联合'],[1536,'丹麦-挪威时期'],[1814,'瑞典-挪威联合'],[1905,'现代']],
  DK:[[793,'维京时代'],[1050,'丹麦王国'],[1397,'卡尔马联合'],[1536,'丹麦-挪威时期'],[1849,'君主立宪时期'],[1945,'现代']],
  FI:[[1150,'瑞典统治时期'],[1809,'芬兰大公国'],[1917,'现代']],
  BE:[[-50,'罗马高卢'],[481,'法兰克王国'],[1384,'勃艮第尼德兰'],[1482,'哈布斯堡尼德兰'],[1795,'法国统治时期'],[1815,'荷兰联合王国'],[1830,'比利时王国'],[1945,'现代']],
  AR:[[1536,'西班牙殖民时期'],[1816,'独立初期'],[1880,'寡头共和国'],[1946,'庇隆时期'],[1955,'现代']],
  UY:[[1726,'西班牙殖民时期'],[1828,'共和国时期'],[1950,'现代']],PY:[[1537,'西班牙殖民时期'],[1811,'共和国时期'],[1950,'现代']],VE:[[1522,'西班牙殖民时期'],[1811,'独立时期'],[1950,'现代']],
  ZA:[[1652,'荷兰开普殖民地'],[1806,'英国殖民时期'],[1910,'南非联邦'],[1948,'种族隔离时期'],[1994,'现代']],
  GE:[[-550,'科尔基斯与伊比利亚'],[337,'基督教王国时期'],[1008,'格鲁吉亚王国'],[1490,'诸王国时期'],[1801,'俄罗斯帝国时期'],[1921,'苏联时期'],[1991,'现代']],
  AM:[[-860,'乌拉尔图'],[-331,'亚美尼亚王国'],[428,'诸国统治时期'],[1828,'俄罗斯帝国时期'],[1920,'苏联时期'],[1991,'现代']],
  AZ:[[651,'早期伊斯兰时期'],[1501,'萨非王朝'],[1828,'俄罗斯帝国时期'],[1920,'苏联时期'],[1991,'现代']],
  UZ:[[-550,'粟特与花剌子模时期'],[651,'早期伊斯兰时期'],[1220,'蒙古统治时期'],[1370,'帖木儿帝国'],[1500,'诸汗国时期'],[1865,'俄罗斯帝国时期'],[1924,'苏联时期'],[1991,'现代']],
  TM:[[-247,'安息帝国'],[651,'早期伊斯兰时期'],[1037,'塞尔柱帝国'],[1220,'蒙古统治时期'],[1881,'俄罗斯帝国时期'],[1924,'苏联时期'],[1991,'现代']],
  KZ:[[552,'突厥汗国时期'],[1220,'蒙古统治时期'],[1465,'哈萨克汗国'],[1847,'俄罗斯帝国时期'],[1920,'苏联时期'],[1991,'现代']],KG:[[552,'突厥汗国时期'],[1220,'蒙古统治时期'],[1876,'俄罗斯帝国时期'],[1924,'苏联时期'],[1991,'现代']],
  MN:[[-209,'匈奴时期'],[552,'突厥汗国时期'],[1206,'蒙古帝国'],[1368,'北元时期'],[1691,'清朝统治时期'],[1911,'博格多汗国'],[1924,'现代']],
  HR:[[925,'克罗地亚王国'],[1102,'匈牙利联合时期'],[1527,'哈布斯堡时期'],[1918,'南斯拉夫时期'],[1991,'现代']],
  SI:[[1335,'哈布斯堡时期'],[1918,'南斯拉夫时期'],[1991,'现代']],MK:[[-808,'马其顿王国'],[-146,'罗马统治时期'],[395,'拜占庭时期'],[1395,'奥斯曼统治时期'],[1912,'南斯拉夫时期'],[1991,'现代']],
  LT:[[1236,'立陶宛大公国'],[1569,'波兰-立陶宛联邦'],[1795,'俄罗斯帝国时期'],[1918,'第一共和国'],[1940,'苏联时期'],[1990,'现代']],
  LV:[[1201,'利沃尼亚时期'],[1561,'波兰与瑞典统治时期'],[1721,'俄罗斯帝国时期'],[1918,'第一共和国'],[1940,'苏联时期'],[1991,'现代']],
  EE:[[1219,'丹麦与利沃尼亚时期'],[1561,'瑞典统治时期'],[1721,'俄罗斯帝国时期'],[1918,'第一共和国'],[1940,'苏联时期'],[1991,'现代']],
  CY:[[-1200,'希腊化城邦时期'],[-58,'罗马统治时期'],[395,'拜占庭时期'],[1192,'吕西尼昂王国'],[1571,'奥斯曼统治时期'],[1878,'英国统治时期'],[1960,'现代']],
  SG:[[1819,'英国殖民时期'],[1965,'现代']],
});
// which present-day country an ordinary person comes from: fixed for the person, settled by place, year and name culture
const LOCAL_TIMELINES={
  china:[[-1600,'商代'],[-1046,'西周'],[-770,'东周'],[-221,'秦代'],[-206,'西汉'],[9,'新朝'],[25,'东汉'],[220,'三国时期'],[280,'西晋'],[317,'东晋与十六国'],[420,'南北朝'],[589,'隋代'],[618,'唐代'],[907,'五代十国'],[960,'宋辽金时期'],[1279,'元代'],[1368,'明代'],[1644,'清代'],[1912,'民国时期'],[1949,'现代']],
  japan:[[250,'古坟时期'],[592,'飞鸟时代'],[710,'奈良时代'],[794,'平安时代'],[1185,'镰仓时代'],[1333,'建武新政时期'],[1336,'室町时代'],[1573,'安土桃山时代'],[1603,'江户时代'],[1868,'明治时代'],[1912,'大正时代'],[1926,'昭和时代'],[1989,'平成时代'],[2019,'令和时代']],
  egypt:[[-3100,'古埃及早王朝时期'],[-2686,'古埃及古王国'],[-2125,'古埃及第一中间期'],[-2055,'古埃及中王国'],[-1773,'古埃及第二中间期'],[-1550,'古埃及新王国'],[-1069,'古埃及第三中间期'],[-664,'古埃及后期'],[-332,'希腊化埃及'],[-305,'托勒密王朝'],[-30,'罗马治下的埃及'],[395,'东罗马治下的埃及'],[642,'早期伊斯兰时期'],[969,'法蒂玛王朝'],[1171,'阿尤布王朝'],[1250,'马穆鲁克时期'],[1517,'奥斯曼治下的埃及'],[1867,'埃及赫迪夫时期'],[1914,'埃及苏丹国'],[1922,'埃及王国'],[1953,'埃及共和国时期']],
  italy:[[-753,'罗马王政时期'],[-509,'罗马共和国时期'],[-27,'罗马帝国时期'],[476,'意大利早期中世纪'],[1000,'意大利城邦兴起时期'],[1350,'意大利文艺复兴'],[1600,'意大利诸邦时期'],[1861,'意大利王国'],[1946,'意大利共和国时期']],
  greece:[[-800,'古希腊古风时期'],[-480,'古希腊古典时期'],[-323,'希腊化时期'],[-146,'罗马治下的希腊'],[395,'东罗马时期'],[1204,'希腊中世纪晚期'],[1500,'奥斯曼时代的希腊'],[1830,'近代希腊'],[1974,'希腊第三共和国']],
  mesopotamia:[[-3300,'两河城市兴起时期'],[-2900,'苏美尔早王朝'],[-2334,'阿卡德时期'],[-2112,'乌尔第三王朝'],[-2004,'两河诸王国时期'],[-1894,'古巴比伦时期'],[-1595,'两河晚青铜时代'],[-911,'新亚述时期'],[-626,'新巴比伦时期'],[-539,'阿契美尼德时期'],[-331,'希腊化两河流域'],[-141,'安息时期'],[224,'萨珊时期'],[637,'早期伊斯兰时期'],[750,'阿拔斯时期'],[1258,'蒙古伊儿汗时期'],[1335,'两河中世纪晚期'],[1638,'奥斯曼时代的两河流域'],[1921,'伊拉克王国'],[1958,'伊拉克共和国时期']],
  iran:[[-550,'阿契美尼德时期'],[-330,'伊朗希腊化时期'],[-247,'安息时期'],[224,'萨珊时期'],[651,'早期伊斯兰时期'],[1050,'塞尔柱时期'],[1220,'伊朗蒙古时期'],[1335,'伊朗诸王朝时期'],[1501,'萨法维王朝'],[1736,'伊朗后萨法维时期'],[1796,'卡扎尔王朝'],[1925,'巴列维时期'],[1979,'伊朗伊斯兰共和国时期']],
  indus:[[-2600,'印度河文明成熟期'],[-1900,'印度河文明晚期'],[-1300,null]],
  northIndia:[[-1500,'吠陀时期'],[-600,'列国时期'],[-322,'孔雀王朝时期'],[-185,'南亚古典早期'],[320,'笈多王朝时期'],[550,'北印度诸王国时期'],[1206,'德里苏丹国时期'],[1526,'莫卧儿时代'],[1858,'英属印度时期'],[1947,null]],
  southIndia:[[-300,'南印度早期诸王国'],[600,'南印度中世纪早期'],[850,'南印度中世纪诸王国'],[1350,'南印度诸邦时期'],[1800,'南印度殖民时期'],[1947,null]],
  mesoamerica:[[-2000,'中美洲前古典期'],[250,'中美洲古典期'],[900,'中美洲后古典期'],[1521,'中美洲殖民时期'],[1821,null]],
  andes:[[-900,'安第斯早期地平线'],[-200,'安第斯早期中间期'],[600,'安第斯中地平线'],[1000,'安第斯晚期中间期'],[1470,'安第斯晚期地平线'],[1532,'安第斯殖民时期'],[1825,null]],
  deccan:[[-100,'萨塔瓦哈纳时期'],[250,'德干诸王国时期'],[1300,'德干苏丹国时代'],[1700,'德干近世诸邦时期'],[1858,'南亚殖民时期'],[1947,null]],
  mainlandSEA:[[1,'中南半岛早期港市时期'],[700,'中南半岛早期诸王国'],[900,'中南半岛中世纪诸王国'],[1500,'中南半岛近世诸王国'],[1800,'中南半岛殖民时代'],[1954,null]],
  maritimeSEA:[[650,'东南亚海上王国时期'],[1400,'东南亚港口贸易兴盛期'],[1700,'马来群岛殖民时代'],[1950,null]],
  iberia:[[-200,'罗马时代的伊比利亚'],[500,'伊比利亚中世纪早期'],[711,'伊比利亚中世纪诸王国'],[1500,'伊比利亚大航海时代'],[1700,'伊比利亚近世王国'],[1800,null]],
  rhine:[[800,'莱茵地区中世纪早期'],[1000,'神圣罗马帝国时代'],[1806,'莱茵地区近代早期'],[1871,null]],
  maghreb:[[-800,'马格里布古典早期'],[-146,'罗马时代的马格里布'],[700,'马格里布早期伊斯兰时期'],[1050,'马格里布中世纪诸王朝'],[1500,'马格里布近世诸邦'],[1800,'马格里布殖民时代'],[1962,null]],
  westAfrica:[[700,'西非萨赫勒诸王国时期'],[1500,'西非近世诸国'],[1800,null]],
  swahili:[[900,'斯瓦希里沿海城镇兴起时期'],[1200,'斯瓦希里城邦时期'],[1500,null]],
  britain:[[43,'罗马不列颠时期'],[410,'不列颠早期中世纪'],[1066,'不列颠中世纪'],[1485,'都铎时代'],[1603,'斯图亚特时代'],[1714,'乔治时代'],[1837,'维多利亚时代'],[1901,'爱德华时代'],[1910,null]],
  france:[[843,'西法兰克时期'],[987,'卡佩王朝时期'],[1328,'瓦卢瓦时代'],[1589,'波旁王朝时期'],[1789,'法国革命时期'],[1799,'法国执政府时期'],[1804,'法兰西第一帝国'],[1815,'波旁复辟时期'],[1830,'七月王朝'],[1848,'法兰西第二共和国'],[1852,'法兰西第二帝国'],[1870,'法兰西第三共和国'],[1940,'法国战时时期'],[1946,'法兰西第四共和国'],[1958,'法兰西第五共和国']],
  korea:[[-57,'朝鲜半岛三国时代'],[668,'朝鲜半岛南北国时代'],[918,'高丽时代'],[1392,'朝鲜王朝'],[1897,'大韩帝国时期'],[1910,'日本殖民统治时期'],[1945,null]],
};
const TIMELINE_BY_COUNTRY={CN:'china',JP:'japan',EG:'egypt',IT:'italy',GR:'greece',IQ:'mesopotamia',IR:'iran',GB:'britain',FR:'france',KR:'korea',KP:'korea'};
const TIMELINE_BY_PLACE={
  '日本列岛':'japan','尼罗河流域':'egypt','意大利半岛':'italy','两河流域':'mesopotamia','伊朗高原':'iran',
  '恒河平原':'northIndia','印度河流域':'indus','南印度沿岸':'southIndia','德干高原南缘':'southIndia',
  '中美洲':'mesoamerica','墨西哥高原':'mesoamerica','安第斯山地':'andes','东非沿岸':'swahili','不列颠群岛':'britain',
  '德干高原':'deccan','中南半岛':'mainlandSEA','湄公河流域':'mainlandSEA','马来群岛':'maritimeSEA',
  '伊比利亚半岛':'iberia','莱茵河流域':'rhine','马格里布':'maghreb','西非草原':'westAfrica','尼日尔河流域':'westAfrica',
};
// Pack kinds: continent packs only hold people born there; the rare pack never holds N.
// two thirds N; the rest keep their usual proportions
// Country and era packs: a filter on who can be inside, and a rare twin for each country.
PACK_KINDS.cn={name:'中国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:105,sky:'asia',filter:{profiles:["chinaEarly", "chinaImperial", "chinaModern"],places:null,countries:["CN", "TW", "HK", "MO"]},shelf:'normal'};
PACK_KINDS.cnRare={name:'稀有中国包',groups:null,weights:[0,500,100,10,1],lon:105,sky:'rare',filter:{profiles:["chinaEarly", "chinaImperial", "chinaModern"],places:null,countries:["CN", "TW", "HK", "MO"]},shelf:'blue'};
PACK_KINDS.jp={name:'日本包',groups:null,weights:BASE_CARD_WEIGHTS,lon:138,sky:'asia',filter:{profiles:["japan"],places:null,countries:["JP"]},shelf:'normal'};
PACK_KINDS.jpRare={name:'稀有日本包',groups:null,weights:[0,500,100,10,1],lon:138,sky:'rare',filter:{profiles:["japan"],places:null,countries:["JP"]},shelf:'blue'};
PACK_KINDS.kr={name:'韩国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:127,sky:'asia',filter:{profiles:["korea"],places:null,countries:["KR"]},shelf:'normal'};
PACK_KINDS.krRare={name:'稀有韩国包',groups:null,weights:[0,500,100,10,1],lon:127,sky:'rare',filter:{profiles:["korea"],places:null,countries:["KR"]},shelf:'blue'};
PACK_KINDS.in={name:'印度包',groups:null,weights:BASE_CARD_WEIGHTS,lon:78,sky:'asia',filter:{profiles:["india", "tamil"],places:null,countries:["IN"]},shelf:'normal'};
PACK_KINDS.inRare={name:'稀有印度包',groups:null,weights:[0,500,100,10,1],lon:78,sky:'rare',filter:{profiles:["india", "tamil"],places:null,countries:["IN"]},shelf:'blue'};
PACK_KINDS.pk={name:'巴基斯坦包',groups:null,weights:BASE_CARD_WEIGHTS,lon:70,sky:'asia',filter:{profiles:["southasiaMuslim"],places:null,countries:["PK"]},shelf:'normal'};
PACK_KINDS.pkRare={name:'稀有巴基斯坦包',groups:null,weights:[0,500,100,10,1],lon:70,sky:'rare',filter:{profiles:["southasiaMuslim"],places:null,countries:["PK"]},shelf:'blue'};
PACK_KINDS.vn={name:'越南包',groups:null,weights:BASE_CARD_WEIGHTS,lon:106,sky:'oceania',filter:{profiles:["vietnam"],places:null,countries:["VN"]},shelf:'normal'};
PACK_KINDS.vnRare={name:'稀有越南包',groups:null,weights:[0,500,100,10,1],lon:106,sky:'rare',filter:{profiles:["vietnam"],places:null,countries:["VN"]},shelf:'blue'};
PACK_KINDS.th={name:'泰国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:101,sky:'oceania',filter:{profiles:["thai"],places:null,countries:["TH"]},shelf:'normal'};
PACK_KINDS.thRare={name:'稀有泰国包',groups:null,weights:[0,500,100,10,1],lon:101,sky:'rare',filter:{profiles:["thai"],places:null,countries:["TH"]},shelf:'blue'};
PACK_KINDS.ph={name:'菲律宾包',groups:null,weights:BASE_CARD_WEIGHTS,lon:122,sky:'oceania',filter:{profiles:["filipino"],places:null,countries:["PH"]},shelf:'normal'};
PACK_KINDS.phRare={name:'稀有菲律宾包',groups:null,weights:[0,500,100,10,1],lon:122,sky:'rare',filter:{profiles:["filipino"],places:null,countries:["PH"]},shelf:'blue'};
PACK_KINDS.id={name:'印尼包',groups:null,weights:BASE_CARD_WEIGHTS,lon:113,sky:'oceania',filter:{profiles:["indoModern", "southeast"],places:["马来群岛"],countries:["ID"]},shelf:'normal'};
PACK_KINDS.idRare={name:'稀有印尼包',groups:null,weights:[0,500,100,10,1],lon:113,sky:'rare',filter:{profiles:["indoModern", "southeast"],places:["马来群岛"],countries:["ID"]},shelf:'blue'};
PACK_KINDS.tr={name:'土耳其包',groups:null,weights:BASE_CARD_WEIGHTS,lon:35,sky:'africa',filter:{profiles:["turkish"],places:null,countries:["TR"]},shelf:'normal'};
PACK_KINDS.trRare={name:'稀有土耳其包',groups:null,weights:[0,500,100,10,1],lon:35,sky:'rare',filter:{profiles:["turkish"],places:null,countries:["TR"]},shelf:'blue'};
PACK_KINDS.ir={name:'伊朗包',groups:null,weights:BASE_CARD_WEIGHTS,lon:53,sky:'africa',filter:{profiles:["iran", "persian"],places:null,countries:["IR"]},shelf:'normal'};
PACK_KINDS.irRare={name:'稀有伊朗包',groups:null,weights:[0,500,100,10,1],lon:53,sky:'rare',filter:{profiles:["iran", "persian"],places:null,countries:["IR"]},shelf:'blue'};
PACK_KINDS.ar={name:'阿拉伯包',groups:null,weights:BASE_CARD_WEIGHTS,lon:45,sky:'africa',filter:{profiles:["west"],places:["阿拉伯半岛", "两河流域", "黎凡特", "马格里布"],countries:["SA", "IQ", "SY", "LB", "PS", "JO", "DZ", "TN", "MA", "LY"]},shelf:'normal'};
PACK_KINDS.arRare={name:'稀有阿拉伯包',groups:null,weights:[0,500,100,10,1],lon:45,sky:'rare',filter:{profiles:["west"],places:["阿拉伯半岛", "两河流域", "黎凡特", "马格里布"],countries:["SA", "IQ", "SY", "LB", "PS", "JO", "DZ", "TN", "MA", "LY"]},shelf:'blue'};
PACK_KINDS.eg={name:'埃及包',groups:null,weights:BASE_CARD_WEIGHTS,lon:31,sky:'africa',filter:{profiles:["egypt", "nileLate", "west"],places:["尼罗河流域"],countries:["EG"]},shelf:'normal'};
PACK_KINDS.egRare={name:'稀有埃及包',groups:null,weights:[0,500,100,10,1],lon:31,sky:'rare',filter:{profiles:["egypt", "nileLate", "west"],places:["尼罗河流域"],countries:["EG"]},shelf:'blue'};
PACK_KINDS.ng={name:'尼日利亚包',groups:null,weights:BASE_CARD_WEIGHTS,lon:8,sky:'africa',filter:{profiles:["africa"],places:["尼日尔河流域", "几内亚湾沿岸"],countries:["NG"]},shelf:'normal'};
PACK_KINDS.ngRare={name:'稀有尼日利亚包',groups:null,weights:[0,500,100,10,1],lon:8,sky:'rare',filter:{profiles:["africa"],places:["尼日尔河流域", "几内亚湾沿岸"],countries:["NG"]},shelf:'blue'};
PACK_KINDS.et={name:'埃塞俄比亚包',groups:null,weights:BASE_CARD_WEIGHTS,lon:39,sky:'africa',filter:{profiles:["eastafrica"],places:["东非高原"],countries:["ET"]},shelf:'normal'};
PACK_KINDS.etRare={name:'稀有埃塞俄比亚包',groups:null,weights:[0,500,100,10,1],lon:39,sky:'rare',filter:{profiles:["eastafrica"],places:["东非高原"],countries:["ET"]},shelf:'blue'};
PACK_KINDS.ke={name:'肯尼亚包',groups:null,weights:BASE_CARD_WEIGHTS,lon:37,sky:'africa',filter:{profiles:["eastafrica", "swahili"],places:["东非大湖区", "东非沿岸"],countries:["KE"]},shelf:'normal'};
PACK_KINDS.keRare={name:'稀有肯尼亚包',groups:null,weights:[0,500,100,10,1],lon:37,sky:'rare',filter:{profiles:["eastafrica", "swahili"],places:["东非大湖区", "东非沿岸"],countries:["KE"]},shelf:'blue'};
PACK_KINDS.gb={name:'英国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-2,sky:'europe',filter:{profiles:["british"],places:null,countries:["GB"]},shelf:'normal'};
PACK_KINDS.gbRare={name:'稀有英国包',groups:null,weights:[0,500,100,10,1],lon:-2,sky:'rare',filter:{profiles:["british"],places:null,countries:["GB"]},shelf:'blue'};
PACK_KINDS.fr={name:'法国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:2,sky:'europe',filter:{profiles:["french"],places:null,countries:["FR"]},shelf:'normal'};
PACK_KINDS.frRare={name:'稀有法国包',groups:null,weights:[0,500,100,10,1],lon:2,sky:'rare',filter:{profiles:["french"],places:null,countries:["FR"]},shelf:'blue'};
PACK_KINDS.de={name:'德国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:10,sky:'europe',filter:{profiles:["europe"],places:["莱茵河流域", "中欧平原", "多瑙河流域"],countries:["DE"]},shelf:'normal'};
PACK_KINDS.deRare={name:'稀有德国包',groups:null,weights:[0,500,100,10,1],lon:10,sky:'rare',filter:{profiles:["europe"],places:["莱茵河流域", "中欧平原", "多瑙河流域"],countries:["DE"]},shelf:'blue'};
PACK_KINDS.it={name:'意大利包',groups:null,weights:BASE_CARD_WEIGHTS,lon:12,sky:'europe',filter:{profiles:["italian", "mediterranean"],places:["意大利半岛"],countries:["IT"]},shelf:'normal'};
PACK_KINDS.itRare={name:'稀有意大利包',groups:null,weights:[0,500,100,10,1],lon:12,sky:'rare',filter:{profiles:["italian", "mediterranean"],places:["意大利半岛"],countries:["IT"]},shelf:'blue'};
PACK_KINDS.es={name:'西班牙包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-4,sky:'europe',filter:{profiles:["iberian"],places:null,countries:["ES"]},shelf:'normal'};
PACK_KINDS.esRare={name:'稀有西班牙包',groups:null,weights:[0,500,100,10,1],lon:-4,sky:'rare',filter:{profiles:["iberian"],places:null,countries:["ES"]},shelf:'blue'};
PACK_KINDS.gr={name:'希腊包',groups:null,weights:BASE_CARD_WEIGHTS,lon:22,sky:'europe',filter:{profiles:["mediterranean"],places:["地中海北岸", "巴尔干半岛"],countries:["GR"]},shelf:'normal'};
PACK_KINDS.grRare={name:'稀有希腊包',groups:null,weights:[0,500,100,10,1],lon:22,sky:'rare',filter:{profiles:["mediterranean"],places:["地中海北岸", "巴尔干半岛"],countries:["GR"]},shelf:'blue'};
PACK_KINDS.ru={name:'俄罗斯包',groups:null,weights:BASE_CARD_WEIGHTS,lon:60,sky:'europe',filter:{profiles:["russian"],places:null,countries:["RU"]},shelf:'normal'};
PACK_KINDS.ruRare={name:'稀有俄罗斯包',groups:null,weights:[0,500,100,10,1],lon:60,sky:'rare',filter:{profiles:["russian"],places:null,countries:["RU"]},shelf:'blue'};
PACK_KINDS.us={name:'美国包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-98,sky:'americas',filter:{profiles:["north"],places:["北美东岸", "北美内陆", "北美西岸"],countries:["US"]},shelf:'normal'};
PACK_KINDS.usRare={name:'稀有美国包',groups:null,weights:[0,500,100,10,1],lon:-98,sky:'rare',filter:{profiles:["north"],places:["北美东岸", "北美内陆", "北美西岸"],countries:["US"]},shelf:'blue'};
PACK_KINDS.mx={name:'墨西哥包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-102,sky:'americas',filter:{profiles:["spanish", "americaEarly"],places:["墨西哥高原", "中美洲", "加勒比海沿岸"],countries:["MX"]},shelf:'normal'};
PACK_KINDS.mxRare={name:'稀有墨西哥包',groups:null,weights:[0,500,100,10,1],lon:-102,sky:'rare',filter:{profiles:["spanish", "americaEarly"],places:["墨西哥高原", "中美洲", "加勒比海沿岸"],countries:["MX"]},shelf:'blue'};
PACK_KINDS.br={name:'巴西包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-50,sky:'americas',filter:{profiles:["brazil"],places:null,countries:["BR"]},shelf:'normal'};
PACK_KINDS.brRare={name:'稀有巴西包',groups:null,weights:[0,500,100,10,1],lon:-50,sky:'rare',filter:{profiles:["brazil"],places:null,countries:["BR"]},shelf:'blue'};
PACK_KINDS.pe={name:'秘鲁包',groups:null,weights:BASE_CARD_WEIGHTS,lon:-75,sky:'americas',filter:{profiles:["andes", "spanish"],places:["安第斯山地"],countries:["PE"]},shelf:'normal'};
PACK_KINDS.peRare={name:'稀有秘鲁包',groups:null,weights:[0,500,100,10,1],lon:-75,sky:'rare',filter:{profiles:["andes", "spanish"],places:["安第斯山地"],countries:["PE"]},shelf:'blue'};
PACK_KINDS.au={name:'澳大利亚包',groups:null,weights:BASE_CARD_WEIGHTS,lon:135,sky:'oceania',filter:{profiles:["north", "ocean"],places:["澳洲东岸", "波利尼西亚群岛", "南太平洋沿岸"],countries:["AU"]},shelf:'normal'};
PACK_KINDS.auRare={name:'稀有澳大利亚包',groups:null,weights:[0,500,100,10,1],lon:135,sky:'rare',filter:{profiles:["north", "ocean"],places:["澳洲东岸", "波利尼西亚群岛", "南太平洋沿岸"],countries:["AU"]},shelf:'blue'};
PACK_KINDS.ancient={name:'远古包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'africa',filter:{from:null,to:-1000},shelf:'normal'};
PACK_KINDS.antiquity={name:'古代包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'asia',filter:{from:-1000,to:500},shelf:'normal'};
PACK_KINDS.medieval={name:'中世纪包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'europe',filter:{from:500,to:1500},shelf:'normal'};
PACK_KINDS.earlymodern={name:'近代包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'americas',filter:{from:1500,to:1900},shelf:'normal'};
PACK_KINDS.modern={name:'现代包',groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'oceania',filter:{from:1900,to:null},shelf:'normal'};
PACK_KINDS.superRare={name:'超稀有包',groups:null,weights:[0,0,100,10,1],lon:null,sky:'rare',shelf:'purple'};
PACK_KINDS.mega={name:'超大稀有包',groups:null,weights:[0,500,100,10,1],lon:null,sky:'rare',shelf:'purple'};
// Themed packs: a filter on the person as they are on the card (age, sex, an attribute, a trade).
{const themed=(key,name,filter)=>{PACK_KINDS[key]={name,groups:null,weights:BASE_CARD_WEIGHTS,lon:null,sky:'base',filter,shelf:'normal'};},attr=i=>p=>p.attributes[i].score>=85;
  themed('kid','儿童包',{age:[36,143]});themed('youth','青年包',{age:[216,419]});themed('elder','老人包',{age:[780,1500]});
  themed('women','女性包',{female:true});themed('men','男性包',{female:false});
  themed('genius','天才包',{test:attr(1)});themed('beauty','美人包',{test:attr(4)});themed('lucky','幸运包',{test:attr(5)});themed('strong','强壮包',{test:attr(0)});themed('happy','幸福包',{test:attr(2)});
  themed('warrior','战士包',{age:[192,1500],test:p=>/兵|武士|战士|骑士|卫士|弓手|军/.test(p.role)});}
// country packs: India and the US include their earlier codes, the Arab pack its whole region
{const extra={in:['INS','IND'],ar:['YE','OM'],us:['USN']}; // a country pack only holds its own country (older names of it included)
  for(const [k,codes] of Object.entries(extra))for(const key of [k,k+'Rare'])PACK_KINDS[key].filter.countries.push(...codes);}
for(const k of ['africa','asia','europe','americas','oceania'])PACK_KINDS[k].shelf='normal';
PACK_KINDS.rare.shelf='blue';PACK_KINDS.gold.shelf='gold';PACK_KINDS.past.shelf='purple';PACK_KINDS.namesake.shelf='purple';
const FAMOUS_PACK_ODDS={regularTiers:[1,2,3],urChance:.01};
for(const [key,name,region] of [
  ['goldFamous','黄金名人包',null],
  ['europeFamous','欧洲名人包','europe'],
  ['asiaFamous','亚洲名人包','asia'],
  ['americasFamous','美洲名人包','americas'],
  ['famous','名人包',null],
]){
  const gold=key==='goldFamous';
  PACK_KINDS[key]={name,region,groups:region?PACK_KINDS[region].groups:null,
    shelf:gold?'gold':'purple',famous:gold?{regularTiers:[3],urChance:.05}:FAMOUS_PACK_ODDS};
}
for(const [id] of HISTORICAL_ROWS){
  const identity=identityOf(id),ages=historicalAgeBoundaries(identity);
  for(let i=1;i<ages.length;i++){
    const start=ages[i-1],span=ages[i]-start;
    const {tier,score}=snapshot(identity,start);
    HISTORICAL_TIERS[tier].push([span/(identity.maxAge+1),{identity,start,span,score}]);
  }
}
const HISTORICAL_TIER_MASS=HISTORICAL_TIERS.map(pool=>pool.reduce((sum,[weight])=>sum+weight,0));
const FAMOUS_UR_SHARE=(()=>{const famous=new Set(HISTORICAL_TIERS[4].map(([,e])=>e.identity.id)).size,ordinary=GIFT_BLOCKS.filter(([t])=>t===4).reduce((s,b)=>s+b[2],0);return famous/(famous+ordinary);})();
const UNIFORM_12_COEFFICIENTS=[1,-12,66,-220,495,-792,924];
if(typeof document==='undefined'){
  globalThis.__bc100SettleDraw=settleDrawAction;
  globalThis.__bc100MigrateDrawPending=migrateDrawPending;
  globalThis.__bc100IsUrCard=key=>{
    if(!validKey(key))return false;
    const [id,age]=key.split(':').map(Number);
    const identity=identityOf(id);
    return rarityAt(identity,clamp(age,0,identity.maxAge))===4;
  };
  return;
}
const byId = id => document.getElementById(id);
/* ===================== presentation layer: art ===================== */
const TAU=Math.PI*2;
const hexRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixHex=(a,b,t)=>{const x=hexRgb(a),y=hexRgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const rgba=(h,a)=>{const [r,g,b]=hexRgb(h);return `rgba(${r},${g},${b},${a})`;};

function spacedText(ctx,text,x,y,track){
  const chars=[...text],widths=chars.map(c=>ctx.measureText(c).width);
  let px=x-(widths.reduce((a,b)=>a+b,0)+track*(chars.length-1))/2;
  ctx.textAlign='left';
  chars.forEach((c,i)=>{ctx.fillText(c,px,y);px+=widths[i]+track;});
}
function paperTexture(strength){
  const c=document.createElement('canvas');c.width=c.height=180;
  const ctx=c.getContext('2d'),img=ctx.createImageData(180,180),rng=randomFor(20261112,0x5eed);
  for(let i=0;i<img.data.length;i+=4){const v=rng();img.data[i]=img.data[i+1]=img.data[i+2]=v<.5?70:255;img.data[i+3]=Math.floor(rng()*22*strength);}
  ctx.putImageData(img,0,0);
  ctx.lineCap='round';
  for(let i=0;i<220;i++){
    const x=rng()*180,y=rng()*180,a=rng()*TAU,l=3+rng()*9;
    ctx.strokeStyle=rng()<.5?`rgba(90,70,40,${.1*strength})`:`rgba(255,255,255,${.3*strength})`;ctx.lineWidth=.4+rng()*.5;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+Math.cos(a)*l*.5+rng()*2,y+Math.sin(a)*l*.5+rng()*2,x+Math.cos(a)*l,y+Math.sin(a)*l);ctx.stroke();
  }
  return c.toDataURL();
}
function drawCardBack(canvas){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,u=w/100;
  paintSpace(ctx,w,h,13);
  ctx.strokeStyle='rgba(225,232,255,.85)';ctx.lineWidth=1.1*u;ctx.strokeRect(5*u,5*u,w-10*u,h-10*u);
  ctx.strokeStyle='rgba(205,215,255,.35)';ctx.lineWidth=.35*u;ctx.strokeRect(7.4*u,7.4*u,w-14.8*u,h-14.8*u);
  const g=ctx.createRadialGradient(w/2,h/2,w*.2,w/2,h/2,w*.38);g.addColorStop(0,'rgba(120,190,255,.6)');g.addColorStop(1,'rgba(120,190,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  drawGlobe2D(ctx,w/2,h/2,w*.26);
}

/* ---------- portraits ---------- */
const SKIN_TONES=[['#f2d5bd','#dcb399'],['#eac4a4','#d0a184'],['#deb18b','#c18f70'],['#cf9e77','#b07d5e'],['#ba8865','#9c6b50'],['#a47556','#875a42'],['#8f5f47','#744939'],['#7a503d','#623d30'],['#6b4537','#55342c']];
const SKIN_RANGE={'东非':[4,9],'西非':[4,9],'北非':[2,7],'欧洲':[0,5],'东亚':[0,5],'南亚':[2,8],'东南亚':[2,8],'美洲':[1,8],'西亚':[1,7],'大洋洲':[2,9]};
const SCENES=[
  {sky:['#7f7fb4','#dfa39c','#f7d9b4'],disc:'#fff2d6',far:'#b58aa2',near:'#6f5b88'},
  {sky:['#7fadd0','#c4dde6','#f2ecd9'],disc:'#fffdf4',far:'#98b9bb',near:'#668d90'},
  {sky:['#6f5486','#dc8a5e','#f8d290'],disc:'#fff3c8',far:'#ae6552',near:'#66394f'},
  {sky:['#22244f','#7d5488','#eea588'],disc:'#ffdcc8',far:'#56467c',near:'#2c2a55'},
  {sky:['#0a0e2c','#1c2757','#465290'],disc:'#eef2ff',far:'#273063',near:'#131739',stars:true},
  {sky:['#96aaa8','#cbd4cb','#efe9da'],disc:'#ffffff',far:'#a3b3aa',near:'#788e87'},
  {sky:['#0d3945','#2c7b83','#c2e5d2'],disc:'#f4fff2',far:'#2a666d',near:'#143f49'},
];
const CLOTH=[['#8e3b46','#6c2934','#e6c79a'],['#2f4f6f','#213a54','#d8c08a'],['#3f6b5a','#2c4f43','#e9d7a8'],['#b8763a','#905827','#f3e1b6'],['#5b4a86','#433568','#e2cfee'],['#c9b99a','#a69577','#7a5a3a'],['#7d8a5a','#5f6b42','#efe3b8'],['#a24f3a','#7d3929','#f0d2a0'],['#3a3e47','#25282f','#c9ccd6'],['#e6dfd0','#c7beab','#8a6a3c'],['#5f7f96','#466276','#f1e6c8'],['#8a5a6e','#6a4154','#f0d6c0']];
const HAIR_DARK=['#1c1614','#2a1f1a','#231a18','#33241c','#161316'];
const HAIR_LIGHT=['#5a4032','#7a5638','#a07a4c','#c2a06a','#8a4226'];

// Pixel portraits: a tiny figure standing in a small isometric diorama of the place and time they lived. Every card is alive.
const pxRgbCache=new Map();
const pxRgb=h=>{let v=pxRgbCache.get(h);if(!v){v=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];pxRgbCache.set(h,v);}return v;};
const pxMix=(a,b,t)=>{const x=pxRgb(a),y=pxRgb(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const pxPick=(r,list)=>list[Math.floor(r()*list.length)];
const isoX=(gx,gy)=>ISO_OX+(gx-gy)*4,isoY=(gx,gy,z=0)=>ISO_OY+(gx+gy)*2-z;
function pxBuffer(d,tint){
  const col=tint?c=>tint(c):c=>c;
  const B={d,
    raw(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=PX_W||y>=PX_H)return;const v=pxRgb(c),i=(y*PX_W+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255;},
    set(x,y,c){B.raw(x,y,col(c));},
    rect(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)B.set(x+i,y+j,c);},
    oval(cx,cy,rx,ry,c,c2){for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)if((x/rx)**2+(y/ry)**2<=1.08)B.set(cx+x,cy+y,c2&&(x>rx*.25||y>ry*.45)?c2:c);},
    stamp(rows,x,y,pal){rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch!=='.'&&pal[ch])B.set(x+i,y+j,pal[ch]);}});},
    shade(x,y,f){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=PX_W||y>=PX_H)return;const i=(y*PX_W+x)*4;d[i]*=f;d[i+1]*=f;d[i+2]*=f;},
    shadow(cx,cy,rx){for(let x=-rx;x<=rx;x++){B.shade(cx+x,cy,.8);if(Math.abs(x)<rx-1)B.shade(cx+x,cy+1,.8);}},
    // A box standing on the grid: its top and the two faces turned to the viewer.
    box(gx,gy,w,d2,h,[top,left,right],z0=0,opt={}){
      const Lx=isoX(gx,gy+d2),Ly=isoY(gx,gy+d2),Bx=isoX(gx,gy),By=isoY(gx,gy),Rx=isoX(gx+w,gy),Fx=isoX(gx+w,gy+d2),Fy=isoY(gx+w,gy+d2);
      const lo=x=>Math.floor(x<Fx?Ly+(x-Lx+1)/2:Fy-(x-Fx)/2)-z0,up=x=>Math.floor(x<Bx?Ly-(x-Lx+1)/2:By+(x-Bx)/2)-z0;
      const x0=Math.round(Lx),x1=Math.round(Rx),rim=pxMix(top,'#ffffff',.22);
      for(let x=x0;x<x1;x++){
        const yb=lo(x)-h,yt=up(x)-h;
        for(let y=yt;y<yb;y++)B.set(x,y,y===yb-1&&h>0?rim:top);
        for(let y=yb;y<yb+h;y++)B.set(x,y,x<Fx?left:right);
        if(opt.crenel&&(x-x0)%2===0)B.set(x,yb-1,x<Fx?left:right);
      }
      if(h>1)for(let y=0;y<h;y++)B.set(Math.round(Fx)-1,lo(Math.round(Fx)-1)-1-y,pxMix(left,'#ffffff',.14));
      const fw=Math.round(Fx)-x0,rw=x1-Math.round(Fx);
      return {fw,rw,h,
        lf:(i,k,c,rawc)=>{const x=x0+i;(rawc?B.raw:B.set)(x,lo(x)-1-k,c);},
        rf:(i,k,c,rawc)=>{const x=Math.round(Fx)+i;(rawc?B.raw:B.set)(x,lo(x)-1-k,c);},
        topX:(Lx+Rx)/2,topY:(By+Fy)/2-z0-h};
    },
    // A hipped roof, cone or pyramid over a footprint: two visible slopes meeting at the apex.
    roof(gx,gy,w,d2,hh,[left,right],z0=0){
      const Lx=isoX(gx,gy+d2),Ly=isoY(gx,gy+d2)-z0,Rx=isoX(gx+w,gy),Ry=isoY(gx+w,gy)-z0,Fx=isoX(gx+w,gy+d2),Fy=isoY(gx+w,gy+d2)-z0;
      const Ax=isoX(gx+w/2,gy+d2/2),Ay=isoY(gx+w/2,gy+d2/2)-z0-hh;
      for(let x=Math.round(Lx);x<Math.round(Rx);x++){
        const yb=Math.floor(x<Fx?Ly+(x-Lx+1)/2:Fy-(x-Fx)/2);
        const yt=Math.round(x<Ax?Ly+(Ay-Ly)*(x-Lx)/(Ax-Lx||1):Ay+(Ry-Ay)*(x-Ax)/(Rx-Ax||1));
        for(let y=yt;y<yb;y++)B.set(x,y,x<Ax?(y===yt?pxMix(left,'#ffffff',.25):left):right);
      }
      return {x:Math.round(Ax),y:Math.round(Ay)};
    },
  };
  return B;
}
const PX_BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
// ground kinds: [tile, alternate tile, seam]
const PX_GROUND={
  g:['#8fd36a','#89cd64','#7cc058'],j:['#6cba5a','#66b454','#58a648'],y:['#dcc474','#d6be6e','#c4ac5c'],s:['#ecd49c','#e8cf96','#d8be84'],
  d:['#c8a070','#c39b6b','#b08a5c'],p:['#d4d0c8','#cecac2','#b8b4ac'],a:['#8c90a0','#888c9c','#7a7e8e'],t:['#e8dec8','#e2d8c0','#cfc2a8'],
  w:['#4aa8d8','#46a4d4','#3f98c8'],f:['#e8c860','#dcbc54','#c4a444'],r:['#8ed0a4','#86c89c','#6cb488'],n:['#f4f6fa','#eceff6','#d8dde8'],
  m:['#a8b888','#a2b282','#909f72'],k:['#b8b0a8','#b2aaa2','#9c948c'],
};
const pxF3=(top,c,k=.2)=>[top,c,pxMix(c,'#2a2440',k)];
const pxR2=(c,k=.22)=>[c,pxMix(c,'#2a2440',k)];
const PX_SPR={
  tree:['...ggg...','.gGGgggd.','gGGggggdd','gGgggggdd','ggggggddd','.ggggddd.','..dddDd..','....o....','....o....'],
  pine:['...G...','..gGd..','.ggGdd.','..gGd..','.ggGdd.','gggGddd','.ggGdd.','ggggddd','...o...'],
  cypress:['..G..','.gGd.','.gGd.','.gGd.','ggGdd','ggGdd','ggGdd','.gGd.','..o..'],
  palm:['.gg...gg.','gGGg.gGGg','..gGgGg..','.gg.o.gg.','g...o...g','....o....','...o.....','...o.....','...o.....','...o.....'],
  bamboo:['.g..G.','gG.gG.','.G..Gg','.G.gG.','gG..G.','.G..Gg','.G..G.','.G..G.','.G..G.','.G..G.'],
  acacia:['..ggGGggg...','gGGGGGGGGgd.','.ggggGggddd.','...o..o.....','....oo......','....o.......','....o.......'],
  baobab:['g.gg.gg.g','.gGgGgGg.','..o.o.o..','..ooooo..','...oOo...','...oOo...','...oOo...','..ooOoo..'],
  cactus:['..gG..','..gG.g','g.gG.g','g.gGgg','gggG..','..gG..','..gG..'],
  bush:['.gGg.','gGggd','gggdd'],
  rock:['.lll.','llrrd','lrrdd'],
  torii:['kkkkkkkkkkk','.rrrrrrrrr.','..r.....r..','.rrrrrrrrr.','..r.....r..','..r.....r..','..r.....r..','..r.....r..'],
  lamp:['.k.','yYy','.k.','.k.','.k.','.k.','.k.','.k.'],
  pole:['.kkkkk.','...k...','.kkkkk.','...k...','...k...','...k...','...k...','...k...','...k...','...k...'],
  llama:['w....','ww...','.w...','.wwww','.wwww','.w..w'],
  lantern:['.k.','rYr','rYr','.k.','.k.','.k.'],
  column:['www','.w.','.w.','.w.','.w.','www'],
  cow:['....kk','bwwwwb','bwbwwb','b....b'],
};
const PX_SPR_PAL={
  tree:{g:'#5fae4a',G:'#86d06a',d:'#3f8a3a',D:'#2f6a30',o:'#8a5a3a'},blossom:{g:'#ffa8c8',G:'#ffd0e0',d:'#e87aa8',D:'#c85a88',o:'#8a5a3a'},
  autumn:{g:'#e8923a',G:'#ffc054',d:'#c86a2a',D:'#a8501e',o:'#8a5a3a'},pine:{g:'#3f8a54',G:'#5aa86a',d:'#2a6a44',o:'#6a4a30'},
  cypress:{g:'#3f8a54',G:'#5aa86a',d:'#2a6a44',o:'#6a4a30'},palm:{g:'#3f9a4a',G:'#6cc45a',o:'#9a7a50'},bamboo:{g:'#7cc45a',G:'#5a9a44'},
  acacia:{g:'#6aa040',G:'#86ba4a',d:'#4a7a30',o:'#5a3a2a'},baobab:{g:'#5f9a3a',G:'#7cba4a',o:'#a88a68',O:'#8a6c4e'},cactus:{g:'#4a9a5a',G:'#6aba70'},
  bush:{g:'#5fae4a',G:'#86d06a',d:'#3f8a3a'},rock:{l:'#b4b4be',r:'#94949e',d:'#70707a'},torii:{k:'#3a2a2a',r:'#d8433a'},
  lamp:{k:'#3a3a44',y:'#3a3a44',Y:'#ffe08a'},pole:{k:'#5a4a40'},llama:{w:'#f4ecd8'},lantern:{k:'#5a4038',r:'#d8433a',Y:'#ffe08a'},column:{w:'#f4f0e6'},
  cow:{k:'#3a2a2a',b:'#6a4a3a',w:'#f4ecd8'},
};
// Scenery pieces. C: {T tinted buffer, r rng, anim, lit, dark}; gx,gy: back corner of a 3x3 plot (or the cell, for small pieces).
const PX_OBJ={
  sprite(C,gx,gy,name,palName){const rows=PX_SPR[name],x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5);
    C.T.shadow(x,y,Math.min(4,rows[0].length>>1));C.T.stamp(rows,x-(rows[0].length>>1),y-rows.length+1,PX_SPR_PAL[palName||name]);
    if(name==='lamp'||name==='lantern'){const ly=y-rows.length+2;if(C.dark>.2){C.T.raw(x,ly,'#fff6c0');for(const [dx,dy] of[[-2,0],[2,0],[0,-1],[-1,1],[1,1]])C.T.shade(x+dx,ly+dy,1.25);}}
  },
  windows(C,b,rowsK,o={}){const glass=C.dark>.2?null:(o.glass||'#5a7aa8');
    for(const k of rowsK){for(let i=1+(o.off||0);i<b.fw-1;i+=o.step||3){const lit=C.r()<(C.dark>.2?.7:0);b.lf(i,k,lit?'#ffe08a':glass||'#3a4468',lit);}
      for(let i=1;i<b.rw-1;i+=o.step||3){const lit=C.r()<(C.dark>.2?.6:0);b.rf(i,k,lit?'#f0c868':pxMix(glass||'#3a4468','#2a2440',.25),lit);}}},
  door(C,b,i,h=3,c='#5a3828'){for(let k=0;k<h;k++){b.lf(i,k,c);b.lf(i+1,k,c);}},
  smoke(C,x,y){C.anim.push((B,t)=>{for(let k=0;k<4;k++){const a=(t*.35+k/4)%1;const px=x+Math.round(Math.sin(a*5+k*2)*1.6+a*2),py=y-Math.round(a*9);B.raw(px,py,a<.5?'#e8e8f0':'#d0d0dc');if(a>.35)B.raw(px+1,py,'#dcdce6');if(a>.6)B.raw(px,py-1,'#d0d0dc');}});},
  fire(C,gx,gy){const x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5);C.T.rect(x-2,y,5,1,'#6a4a30');C.T.set(x-1,y+1,'#5a3a28');C.T.set(x+1,y+1,'#5a3a28');
    C.anim.push((B,t)=>{const f=Math.floor(t*6)%3;B.stamp([['.r.','ryr','ryr'],['r..','ryr','ryy'],['..r','ryr','yyr']][f],x-1,y-3,{r:'#ff7a3a',y:'#ffd866'});if(f===1)B.raw(x,y-4,'#ffb04a');
      const a=(t*.5)%1;B.raw(x+Math.round(Math.sin(a*7)*2),y-4-Math.round(a*7),a<.5?'#ffd866':'#c8c8d0');});
    if(C.dark>.1)for(let dy=-1;dy<=3;dy++)for(let dx=-5;dx<=5;dx++)if(Math.abs(dx)+Math.abs(dy*2)<7)C.T.shade(x+dx,y+dy,1.22);},
  flag(C,x,y,c){C.T.rect(x,y,1,5,'#5a4a4a');C.anim.push((B,t)=>{const f=Math.floor(t*4)%2;B.raw(x+1,y,c);B.raw(x+2,y+(f?0:1),c);B.raw(x+3,y+(f?1:0),c);B.raw(x+1,y+1,c);B.raw(x+2,y+(f?1:2),pxMix(c,'#000000',.15));});},
  eastHouse(C,gx,gy,o={}){const wall=o.wall||'#f2e8d4',roof=o.roof||'#565a6c',post=o.post||'#b8433a';
    C.T.box(gx-.15,gy+.35,3.3,2.3,1,pxF3('#d8d0c0','#c4bcac'));
    const b=C.T.box(gx,gy+.5,3,2,5,pxF3(wall,wall,.14),1);
    for(const i of[0,b.fw-1])for(let k=0;k<5;k++)b.lf(i,k,post);for(let k=0;k<5;k++)b.rf(b.rw-1,k,pxMix(post,'#2a2440',.2));
    PX_OBJ.door(C,b,5,3,'#6a4030');b.lf(2,2,C.dark>.2?'#ffe08a':'#8a6a50',C.dark>.2);b.lf(9,2,C.dark>.2?'#ffe08a':'#8a6a50',C.dark>.2);b.rf(3,2,'#7a5a44');
    const a=C.T.roof(gx-.45,gy+.05,3.9,2.9,5,pxR2(roof),6);C.T.set(a.x,a.y-1,o.tip||'#c9a04a');
    C.T.set(isoX(gx-.45,gy+2.95),isoY(gx-.45,gy+2.95)-7,roof);C.T.set(isoX(gx+3.45,gy+.05)-1,isoY(gx+3.45,gy+.05)-7,pxMix(roof,'#2a2440',.22));},
  pagoda(C,gx,gy,o={}){const wall=o.wall||'#f2e8d4',roof=o.roof||'#565a6c';let z=0;const cx=gx+1.5,cy=gy+1.5;
    C.T.box(cx-1.4,cy-1.4,2.8,2.8,1,pxF3('#d8d0c0','#c4bcac'));z=1;
    for(let k=0;k<3;k++){const s=2.1-k*.45;const b=C.T.box(cx-s/2,cy-s/2,s,s,3,pxF3(wall,wall,.14),z);b.lf(b.fw>>1,0,'#b8433a');b.lf(b.fw>>1,1,'#b8433a');
      const a=C.T.roof(cx-s/2-.4,cy-s/2-.4,s+.8,s+.8,2,pxR2(roof),z+3);z+=4;if(k===2){C.T.set(a.x,a.y-1,'#c9a04a');C.T.set(a.x,a.y-2,'#c9a04a');}}},
  torii(C,gx,gy){PX_OBJ.sprite(C,gx+1,gy+1.6,'torii');},
  cottage(C,gx,gy,o={}){const wall=o.wall||'#f0e4cc',roof=o.roof||'#c9a05a';
    const b=C.T.box(gx+.5,gy+.5,2,2,4,pxF3(wall,wall,.16));
    if(o.timber!==false){for(let k=0;k<4;k++){b.lf(0,k,'#7a5a3a');b.lf(b.fw-1,k,'#7a5a3a');}for(let i=0;i<b.fw;i++)b.lf(i,3,'#7a5a3a');}
    PX_OBJ.door(C,b,3,3);b.lf(6,2,C.dark>.2?'#ffe08a':'#6a8ab0',C.dark>.2);b.rf(3,2,'#5a6a8a');
    C.T.roof(gx+.2,gy+.2,2.6,2.6,5,pxR2(roof),4);
    if(o.chimney!==false){const cx=isoX(gx+2,gy+1.2),cy=isoY(gx+2,gy+1.2)-7;C.T.rect(cx,cy,1,3,'#8a6a5a');PX_OBJ.smoke(C,cx,cy-1);}},
  brickHouse(C,gx,gy,o={}){const wall=o.wall||'#c8785a';
    const b=C.T.box(gx+.5,gy+.5,2,2,8,pxF3(wall,wall,.2));PX_OBJ.windows(C,b,[2,5],{step:2});PX_OBJ.door(C,b,3,3,'#4a3428');
    C.T.roof(gx+.3,gy+.3,2.4,2.4,3,pxR2(o.roof||'#5a5058'),8);
    const cx=isoX(gx+2.1,gy+1.1),cy=isoY(gx+2.1,gy+1.1)-11;C.T.rect(cx,cy,1,3,'#7a5248');PX_OBJ.smoke(C,cx,cy-1);},
  rowHouse(C,gx,gy,o={}){for(let k=0;k<3;k++){const wall=k%2?'#b8644a':'#c8805e';
      const b=C.T.box(gx+k,gy+.6,1,1.8,7+k%2,pxF3('#5a5058',wall,.2));PX_OBJ.windows(C,b,[2,5],{step:2});b.lf(1,0,'#4a3428');b.lf(1,1,'#4a3428');}
    const cx=isoX(gx+1.5,gy+1),cy=isoY(gx+1.5,gy+1)-11;C.T.rect(cx,cy,1,3,'#7a5248');PX_OBJ.smoke(C,cx,cy-1);},
  mudHouse(C,gx,gy,o={}){const wall=o.wall||'#dcc098';
    const b=C.T.box(gx+.4,gy+.4,2.2,2.2,5,pxF3(pxMix(wall,'#ffffff',.12),wall,.16));PX_OBJ.door(C,b,3,3,'#4a3020');b.lf(7,3,'#4a3020');b.rf(3,3,'#3a2418');b.rf(6,3,'#3a2418');
    C.T.box(gx+.4,gy+.4,2.2,2.2,1,pxF3(pxMix(wall,'#ffffff',.12),pxMix(wall,'#ffffff',.06),.12),5,{crenel:o.crenel});
    if(C.r()<.6){const b2=C.T.box(gx+.5,gy+.5,1.1,1.1,3,pxF3(pxMix(wall,'#ffffff',.12),wall,.16),6);b2.lf(2,1,'#4a3020');}
    if(o.awning){C.T.box(gx+.2,gy+2.6,1.4,.6,1,pxF3(o.awning,o.awning,.2),4);}},
  hut(C,gx,gy,o={}){const wall=o.wall||'#b88a5a';const b=C.T.box(gx+.85,gy+.85,1.5,1.5,3,pxF3(wall,wall,.2));b.lf(2,0,'#3a2418');b.lf(2,1,'#3a2418');b.lf(3,0,'#3a2418');b.lf(3,1,'#3a2418');
    C.T.roof(gx+.4,gy+.4,2.4,2.4,6,pxR2(o.roof||'#e0b85a',.2),3);},
  stilt(C,gx,gy,o={}){for(const [px,py] of[[.6,2.4],[2.4,2.4],[2.4,.6]]){const x=isoX(gx+px,gy+py),y=isoY(gx+px,gy+py);C.T.rect(x,y-4,1,4,'#6a4a30');}
    const b=C.T.box(gx+.5,gy+.5,2,2,3,pxF3('#b8845a','#a8744a',.2),4);b.lf(3,0,'#4a3020');b.lf(3,1,'#4a3020');b.lf(6,1,'#4a3020');
    C.T.roof(gx+.1,gy+.1,2.8,2.8,6,pxR2('#c9a05a',.2),7);
    {const x=isoX(gx+1,gy+2.5),y=isoY(gx+1,gy+2.5);for(let k=0;k<4;k++)C.T.set(x-k,y-4+k,'#7a5a3a');}},
  tent(C,gx,gy,o={}){const c=o.c||'#c9a878';const a=C.T.roof(gx+.5,gy+.5,2,2,7,pxR2(c,.2));const x=isoX(gx+1.5,gy+2.5),y=isoY(gx+1.5,gy+2.5);
    C.T.set(a.x,a.y-1,'#6a4a30');C.T.set(a.x-1,a.y-2,'#6a4a30');C.T.set(a.x+1,a.y-2,'#6a4a30');for(let k=0;k<3;k++){C.T.set(x-3,y-2-k,'#4a3428');if(k<2)C.T.set(x-2,y-2-k,'#4a3428');}
    if(o.stripe)for(let k=1;k<6;k+=2)C.T.set(a.x-k,a.y+k+1,o.stripe);},
  cave(C,gx,gy){const rock=pxF3('#a8a4b0','#8c8894',.2);const b=C.T.box(gx,gy,3,3,6,rock);C.T.box(gx+.4,gy+.3,2.1,2.1,4,pxF3('#b4b0bc','#98949f',.2),6);C.T.box(gx+.9,gy+.7,1,1,3,pxF3('#bcb8c4','#a09ca8',.2),10);
    for(let i=3;i<8;i++)for(let k=0;k<(i===3||i===7?3:4);k++)b.lf(i,k,'#2a2430');
    for(const [i,k] of[[1,4],[9,3],[10,1]])b.lf(i,k,'#78747f');b.rf(4,3,'#5f5b66');b.rf(8,2,'#5f5b66');},
  hill(C,gx,gy,o={}){const top=o.top||'#8fd36a',side=o.side||'#9a7a54';
    C.T.box(gx,gy,3,3,4,pxF3(top,side,.2));C.T.box(gx+.5,gy+.4,2,2,4,pxF3(top,side,.2),4);C.T.box(gx+1,gy+.8,1,1,3,pxF3(o.cap||top,o.capSide||side,.2),8);
    if(o.tree){PX_OBJ.sprite(C,gx+2.2,gy+2.2,o.tree==='pine'?'pine':'tree',o.tree);}},
  peak(C,gx,gy,o={}){const c=o.c||'#8a94b0';C.T.roof(gx-.5,gy-.5,4,4,o.h||19,pxR2(c,.22));const k=4*5/(o.h||19);C.T.roof(gx+1.5-k/2,gy+1.5-k/2,k,k,5,pxR2('#ffffff',.1),(o.h||19)-5);},
  pyramid(C,gx,gy,o={}){const s=o.s||4;C.T.roof(gx,gy,s,s,s*3.3,pxR2(o.c||'#ecc880',.2));if(s>3){const cx=isoX(gx+s/2,gy+s/2);for(let k=3;k<s*3;k+=3)C.T.set(cx-k*.6,isoY(gx+s/2,gy+s/2)-s*3.3+k+2,'#d8b468');}},
  ziggurat(C,gx,gy,o={}){const c=o.c||'#d4a86a',cs=[c,pxMix(c,'#ffffff',.1),pxMix(c,'#ffffff',.18)];let z=0;
    for(let k=0;k<3;k++){const s=4-k*1.1,off=k*.55;const b=C.T.box(gx+off,gy+off,s,s,3,pxF3(pxMix(cs[k],'#ffffff',.15),cs[k],.2),z);for(let q=0;q<3;q++){b.lf((b.fw>>1)-1,q,'#f0d8a8');b.lf(b.fw>>1,q,'#f0d8a8');}z+=3;}
    const t=C.T.box(gx+1.6,gy+1.6,.8,.8,3,pxF3('#8ab8d8','#6a98c0',.2),z);t.lf(1,0,'#3a2a2a');t.lf(1,1,'#3a2a2a');},
  stepPyramid(C,gx,gy){let z=0;for(let k=0;k<4;k++){const s=4-k*.85,off=k*.425;const c=k%2?'#a4a894':'#b0b4a0';const b=C.T.box(gx+off,gy+off,s,s,3,pxF3(pxMix(c,'#ffffff',.14),c,.22),z);for(let q=0;q<3;q++){b.lf((b.fw>>1)-1,q,'#d4d8c4');b.lf(b.fw>>1,q,'#d4d8c4');}z+=3;}
    const t=C.T.box(gx+1.55,gy+1.55,.9,.9,3,pxF3('#c8584a','#b8483c',.2),z);t.lf(1,0,'#2a2420');t.lf(1,1,'#2a2420');t.lf(2,0,'#2a2420');},
  temple(C,gx,gy,o={}){C.T.box(gx-.1,gy+.3,3.2,2.4,1,pxF3('#ece6d8','#d8d2c4',.14));C.T.box(gx+.05,gy+.45,2.9,2.1,1,pxF3('#f4f0e6','#e0dace',.14),1);
    const b=C.T.box(gx+.3,gy+.7,2.4,1.6,6,pxF3('#f4f0e6','#b8b0a0',.2),2);
    for(let i=0;i<b.fw;i++)if(i%3===0)for(let k=0;k<6;k++)b.lf(i,k,'#fbf8f0');for(let i=0;i<b.rw;i++)if(i%3===0)for(let k=0;k<6;k++)b.rf(i,k,'#dcd6c8');
    C.T.box(gx+.2,gy+.6,2.6,1.8,1,pxF3('#f4f0e6','#ece6d8',.14),8);C.T.roof(gx+.2,gy+.6,2.6,1.8,3,pxR2(o.roof||'#e8e2d4',.16),9);},
  church(C,gx,gy,o={}){const wall=o.wall||'#e4dccc',roof=o.roof||'#7a5a4a';
    const b=C.T.box(gx+.3,gy+.8,2.4,1.6,6,pxF3(wall,wall,.16));for(const i of[2,5,8]){b.lf(i,2,C.dark>.2?'#ffe08a':'#6a8ab0',C.dark>.2);b.lf(i,3,C.dark>.2?'#ffe08a':'#6a8ab0',C.dark>.2);}
    C.T.roof(gx+.1,gy+.6,2.8,2,4,pxR2(roof),6);
    const t=C.T.box(gx+.3,gy+1.4,1,1,12,pxF3(wall,wall,.16));t.lf(1,0,'#4a3428');t.lf(1,1,'#4a3428');t.lf(2,0,'#4a3428');t.lf(2,1,'#4a3428');t.lf(2,8,'#4a3428');t.lf(1,8,'#4a3428');
    const a=C.T.roof(gx+.15,gy+1.25,1.3,1.3,7,pxR2(roof),12);C.T.set(a.x,a.y-1,'#c9a04a');C.T.set(a.x,a.y-2,'#c9a04a');C.T.set(a.x-1,a.y-2,'#c9a04a');C.T.set(a.x+1,a.y-2,'#c9a04a');C.T.set(a.x,a.y-3,'#c9a04a');},
  castle(C,gx,gy,o={}){const st=o.c||'#b4b0ac';const b=C.T.box(gx,gy+.3,3,2.7,6,pxF3(pxMix(st,'#ffffff',.12),st,.2),0,{crenel:true});
    for(let k=0;k<4;k++){b.lf(5,k,'#3a2a24');b.lf(6,k,'#3a2a24');}b.lf(4,0,'#3a2a24');b.lf(4,1,'#3a2a24');b.lf(7,0,'#3a2a24');b.lf(7,1,'#3a2a24');b.lf(2,3,'#4a4450');b.lf(10,3,'#4a4450');b.rf(3,3,'#3a3440');b.rf(7,3,'#3a3440');
    const k2=C.T.box(gx+.9,gy+.9,1.3,1.3,13,pxF3(pxMix(st,'#ffffff',.18),pxMix(st,'#ffffff',.06),.2),0,{crenel:true});k2.lf(2,9,'#4a4450');k2.rf(2,9,'#3a3440');
    const t=C.T.box(gx-.1,gy+2.3,.9,.9,9,pxF3(pxMix(st,'#ffffff',.18),pxMix(st,'#ffffff',.06),.2),0,{crenel:true});t.lf(1,6,'#4a4450');
    PX_OBJ.flag(C,Math.round(k2.topX),Math.round(k2.topY)-6,o.flag||'#d8433a');},
  mosque(C,gx,gy,o={}){const wall=o.wall||'#ecdcb8',dome=o.dome||'#4aa8b8';
    const b=C.T.box(gx+.3,gy+.3,2.4,2.4,5,pxF3(pxMix(wall,'#ffffff',.14),wall,.16));for(let k=0;k<4;k++){b.lf(4,k,'#5a4030');b.lf(5,k,'#5a4030');}b.lf(3,0,'#5a4030');b.lf(3,1,'#5a4030');b.lf(3,2,'#5a4030');b.lf(6,0,'#5a4030');b.lf(6,1,'#5a4030');b.lf(6,2,'#5a4030');b.lf(1,3,'#4a6a8a');b.lf(8,3,'#4a6a8a');b.rf(3,3,'#3a5a7a');b.rf(6,3,'#3a5a7a');
    C.T.oval(Math.round(b.topX),Math.round(b.topY)-2,4,4,dome,pxMix(dome,'#2a2440',.22));C.T.set(Math.round(b.topX)-1,Math.round(b.topY)-5,pxMix(dome,'#ffffff',.4));C.T.rect(Math.round(b.topX),Math.round(b.topY)-8,1,2,'#e8c048');
    if(o.minaret!==false){const m=C.T.box(gx+2.5,gy+2.5,.6,.6,14,pxF3(pxMix(wall,'#ffffff',.14),wall,.16));const a=C.T.roof(gx+2.35,gy+2.35,.9,.9,3,pxR2(dome),14);C.T.set(a.x,a.y-1,'#e8c048');m.lf(1,10,'#5a4030');}},
  shikhara(C,gx,gy,o={}){const c=o.c||'#d8a070';const b=C.T.box(gx+.3,gy+.3,2.4,2.4,4,pxF3(pxMix(c,'#ffffff',.14),c,.2));for(let k=0;k<3;k++){b.lf(4,k,'#4a2a1c');b.lf(5,k,'#4a2a1c');}
    let z=4;for(let k=0;k<5;k++){const s=1.9-k*.33;C.T.box(gx+1.5-s/2,gy+1.5-s/2,s,s,2,pxF3(pxMix(c,'#ffffff',.2),k%2?c:pxMix(c,'#ffffff',.1),.2),z);z+=2;}
    const x=isoX(gx+1.5,gy+1.5),y=isoY(gx+1.5,gy+1.5)-z;C.T.rect(x-1,y-1,2,1,'#e8c048');C.T.set(x,y-2,'#e8c048');},
  stupa(C,gx,gy){const b=C.T.box(gx+.3,gy+.3,2.4,2.4,2,pxF3('#fbf7ee','#e8e2d4',.14));C.T.box(gx+.7,gy+.7,1.6,1.6,1,pxF3('#fbf7ee','#e8e2d4',.14),2);
    const x=Math.round(b.topX),y=Math.round(b.topY);C.T.oval(x,y-3,4,3,'#fbf7ee','#dcd6c8');C.T.rect(x-1,y-8,2,2,'#e8e2d4');for(let k=0;k<4;k++)C.T.set(x,y-9-k,'#e8c048');},
  factory(C,gx,gy,o={}){const wall=o.wall||'#9a6a5a';const b=C.T.box(gx,gy+.5,3,2,6,pxF3('#6a6068',wall,.2));PX_OBJ.windows(C,b,[2,3],{step:3});PX_OBJ.door(C,b,5,2,'#3a2a2a');
    for(let k=0;k<3;k++)C.T.roof(gx+k,gy+.5,1,2,2,['#7a7078','#5a5058'],6);
    const ch=C.T.box(gx+2.2,gy+.7,.6,.6,15,pxF3('#8a5a4c','#8a5a4c',.2));ch.lf(0,13,'#d8d0c8');ch.lf(1,13,'#d8d0c8');ch.rf(0,13,'#b8b0a8');ch.rf(1,13,'#b8b0a8');PX_OBJ.smoke(C,Math.round(ch.topX),Math.round(ch.topY)-1);},
  apartment(C,gx,gy,o={}){const wall=o.wall||'#e8e0d8';const b=C.T.box(gx+.4,gy+.4,2.2,2.2,o.h||15,pxF3('#a89a94',wall,.16));PX_OBJ.windows(C,b,[2,5,8,11].filter(k=>k<(o.h||15)-1),{step:2,glass:'#6aa8d8'});PX_OBJ.door(C,b,4,2,'#5a4a4a');
    C.T.box(gx+1,gy+1,.6,.6,2,pxF3('#b8aaa4','#988a84',.2),o.h||15);},
  tower(C,gx,gy,o={}){const h=o.h||22,c=o.c||'#7a9ac8';const b=C.T.box(gx+.5,gy+.5,2,2,h,pxF3(pxMix(c,'#ffffff',.3),c,.24));
    for(let k=1;k<h-1;k+=2){for(let i=0;i<b.fw;i++){const lit=C.dark>.2&&C.r()<.45;b.lf(i,k,lit?'#ffe9a8':pxMix(c,'#ffffff',i%3?.28:.5),lit);}for(let i=0;i<b.rw;i++){const lit=C.dark>.2&&C.r()<.35;b.rf(i,k,lit?'#f0c868':pxMix(c,'#1a2040',i%3?.1:.28),lit);}}
    const x=Math.round(b.topX),y=Math.round(b.topY);C.T.rect(x,y-4,1,4,'#5a5a68');C.anim.push((B,t)=>{if(Math.floor(t*1.2)%2)B.raw(x,y-5,'#ff5a5a');});},
  farmhouse(C,gx,gy,o={}){const b=C.T.box(gx+.5,gy+.5,2,2,4,pxF3('#f8f4ec','#f0ece4',.16));PX_OBJ.door(C,b,3,3,'#6a4a30');b.lf(6,2,C.dark>.2?'#ffe08a':'#6aa8d8',C.dark>.2);b.rf(3,2,'#5a8ab8');
    C.T.roof(gx+.25,gy+.25,2.5,2.5,5,pxR2(o.roof||'#c8544a'),4);const cx=isoX(gx+2,gy+1.2),cy=isoY(gx+2,gy+1.2)-7;C.T.rect(cx,cy,1,3,'#8a6a5a');PX_OBJ.smoke(C,cx,cy-1);},
  barn(C,gx,gy){const b=C.T.box(gx+.4,gy+.6,2.2,1.8,5,pxF3('#b8483c','#b8483c',.22));for(let k=0;k<4;k++){b.lf(3,k,'#f4ecd8');b.lf(6,k,'#f4ecd8');}for(let i=3;i<7;i++)b.lf(i,3,'#f4ecd8');b.lf(4,0,'#6a2a24');b.lf(5,0,'#6a2a24');b.lf(4,1,'#6a2a24');b.lf(5,1,'#6a2a24');
    C.T.roof(gx+.2,gy+.4,2.6,2.2,4,pxR2('#6a6470'),5);
    const s=C.T.box(gx+2.5,gy+2.3,.7,.7,9,pxF3('#d8dce4','#c4c8d4',.2));C.T.oval(Math.round(s.topX),Math.round(s.topY)-1,1,1,'#e4e8f0','#b4b8c4');},
  windmill(C,gx,gy,o={}){const b=C.T.box(gx+1,gy+1,1.2,1.2,9,pxF3('#f4ecdc','#ece4d4',.18));b.lf(2,0,'#5a3828');b.lf(2,1,'#5a3828');b.lf(2,5,'#5a6a8a');C.T.roof(gx+.85,gy+.85,1.5,1.5,3,pxR2('#8a5a4a'),9);
    const x=isoX(gx+1,gy+2.2)+2,y=isoY(gx+1,gy+2.2)-9;
    C.anim.push((B,t)=>{const f=Math.floor(t*3)%4,c='#6a4a30',s='#f4ecd8';const arms=[[[1,0],[0,1],[-1,0],[0,-1]],[[1,1],[-1,1],[-1,-1],[1,-1]]][f%2];
      for(const [dx,dy] of arms)for(let k=1;k<=4;k++){B.raw(x+dx*k,y+dy*k*(dx&&dy?1:1),c);if(k>1)B.raw(x+dx*k+(dy?1:0)*(dx?0:1),y+dy*k+(dx?1:0)*(dy?0:1),s);}B.raw(x,y,'#3a2a2a');});},
  moai(C,gx,gy){const b=C.T.box(gx+.3,gy+.3,.8,.8,9,pxF3('#8c8c94','#7a7a84',.24));for(let i=0;i<b.fw;i++)b.lf(i,6,'#4a4a54');b.lf(2,5,'#4a4a54');b.lf(2,4,'#94949c');b.lf(1,2,'#4a4a54');b.lf(2,2,'#4a4a54');C.T.box(gx+.25,gy+.25,.9,.9,1,pxF3('#a0584a','#904838',.2),9);},
  obelisk(C,gx,gy){C.T.box(gx+.1,gy+.1,.8,.8,1,pxF3('#e0c890','#c8b078',.2));const b=C.T.box(gx+.3,gy+.3,.45,.45,12,pxF3('#f0d8a0','#e0c488',.22),1);C.T.roof(gx+.3,gy+.3,.45,.45,2,pxR2('#e8c048'),13);for(const k of[3,6,9])b.lf(0,k,'#b89858');},
  sphinx(C,gx,gy){C.T.box(gx,gy+.3,2,.9,2,pxF3('#e8c880','#d8b468',.2));const h=C.T.box(gx,gy+.9,.8,.6,5,pxF3('#f0d090','#e0bc74',.2));h.lf(1,3,'#5a4030');C.T.box(gx-.05,gy+.85,.9,.7,1,pxF3('#e8b830','#4a6ab8',.2),5);},
  ruins(C,gx,gy){for(const [dx,dy,h] of[[0,.6,7],[.9,.6,4],[1.8,.6,6]]){C.T.box(gx+dx,gy+dy,.5,.5,h,pxF3('#f4f0e6','#e4dfd2',.18));}C.T.box(gx,gy+.6,1.4,.5,1,pxF3('#f4f0e6','#e4dfd2',.18),7);},
  well(C,gx,gy){const b=C.T.box(gx+.15,gy+.15,.7,.7,2,pxF3('#3a5a8a','#a8a4a0',.2));C.T.rect(Math.round(b.topX)-2,Math.round(b.topY)-4,1,4,'#6a4a30');C.T.rect(Math.round(b.topX)+2,Math.round(b.topY)-4,1,4,'#6a4a30');C.T.rect(Math.round(b.topX)-2,Math.round(b.topY)-5,5,1,'#8a5a3a');},
  haystack(C,gx,gy){C.T.shadow(isoX(gx+.5,gy+.5),isoY(gx+.5,gy+.5)+1,3);C.T.roof(gx,gy,1,1,4,pxR2('#f0d070',.18));},
  stall(C,gx,gy,o={}){const b=C.T.box(gx+.1,gy+.2,.9,.6,2,pxF3('#b8845a','#a8744a',.2));b.lf(1,1,'#e85a5a');b.lf(2,1,'#f0b83a');
    const x0=isoX(gx+.1,gy+.8),y0=isoY(gx+.1,gy+.8);C.T.rect(x0,y0-5,1,5,'#6a4a30');C.T.rect(isoX(gx+1,gy+.8)-1,isoY(gx+1,gy+.8)-5,1,5,'#6a4a30');
    const c=o.c||pxPick(C.r,['#d8433a','#4a8ad8','#e8a030']);const t=C.T.box(gx-.1,gy,1.3,1,1,pxF3(c,'#fbf7ee',.1),5);for(let i=0;i<t.fw;i+=2)t.lf(i,0,c);},
  boat(C,gx,gy,o={}){const x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5),sail=o.sail||'#f4f0e6';
    C.anim.push((B,t)=>{const b=Math.floor(t*1.5+gx)%2;B.stamp(['....m..','...sm..','..ssm..','.sssm..','....m..','hhhhhhh','.hhhhh.'],x-3,y-6+b,{m:'#6a4a30',s:sail,h:'#8a5a3a'});B.raw(x-4,y+1,'#a8d8f0');B.raw(x+4,y+1,'#a8d8f0');});},
  wall(C,gx,gy,o={}){for(let i=0;i<o.n;i++){const tower=i%4===1;C.T.box(gx+i,gy,1,.7,tower?6:4,pxF3('#c8b89a','#b8a88a',.2),0,{crenel:true});}},
  fence(C,gx,gy,o={}){for(let i=0;i<o.n;i++){const x=isoX(gx+i+.5,gy),y=isoY(gx+i+.5,gy);C.T.rect(x,y-2,1,2,'#a87a4a');C.T.set(x+1,y-1,'#c49a6a');C.T.set(x+2,y,'#c49a6a');C.T.set(x-1,y-2,'#c49a6a');}},
  flowers(C,gx,gy){const x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5);for(let k=0;k<3;k++){const dx=Math.floor(C.r()*7)-3,dy=Math.floor(C.r()*3)-1;C.T.set(x+dx,y+dy,pxPick(C.r,['#ffffff','#ff9ab8','#ffe066','#ff7a6a']));C.T.set(x+dx,y+dy+1,'#4f9e38');}},
  reeds(C,gx,gy){const x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5);for(const dx of[-2,0,2]){C.T.rect(x+dx,y-3,1,3,'#5a9a44');C.T.set(x+dx,y-4,'#8a5a3a');}},
  lotus(C,gx,gy){const x=isoX(gx+.5,gy+.5),y=isoY(gx+.5,gy+.5);C.T.rect(x-1,y,3,1,'#5aae5a');C.T.set(x,y-1,'#ffa8c8');C.T.rect(x+3,y+1,2,1,'#5aae5a');},
};
for(const name of ['tree','pine','cypress','palm','bamboo','acacia','baobab','cactus','bush','rock','lamp','pole','llama','lantern','column','cow'])PX_OBJ[name]=(C,gx,gy)=>PX_OBJ.sprite(C,gx,gy,name);
PX_OBJ.blossom=(C,gx,gy)=>PX_OBJ.sprite(C,gx,gy,'tree','blossom');PX_OBJ.autumn=(C,gx,gy)=>PX_OBJ.sprite(C,gx,gy,'tree','autumn');
function pxCulture(p){
  if(p.id===CHIANG_ID&&p.year>=1912)return 'republic';
  const k=p.profile,y=p.year,c=p.historical?.country;
  if(y>=1945)return /农|牧|渔|采集|猎/.test(p.role||'')?'modernRural':'modern';
  if(k==='early'||y<-8000)return 'stone';
  if(c==='KR'||c==='KP'||k==='korea')return 'korea';
  if(k==='eastafrica')return 'eastafrica';
  if(k==='vietnam'||k==='thai'||k==='filipino')return 'seasia';
  if(k==='southasiaMuslim')return 'india';
  if(k==='turkish')return y>=1450&&y<1923?'ottoman':'arab';
  if(c==='JP'||k==='japan')return y>=1890?'interwar':'japan';
  if(k==='chinaEarly'||k==='chinaImperial'||k==='chinaModern')return y>=1912?'republic':y>=1645?'qing':'china';
  if(k==='india'||k==='tamil')return 'india';
  if(k==='southeast'||k==='indoModern')return 'seasia';
  if(k==='westAncient')return 'mesopotamia';
  if(k==='iran'||k==='persian')return 'persia';
  if(k==='west')return y>=1450&&y<1923?'ottoman':'arab';
  if(k==='swahili')return 'swahili';
  if(k==='africa')return p.region==='东非'?'eastafrica':'westafrica';
  if(k==='egypt')return 'egypt';
  if(k==='nileLate')return y<400?'classical':'arab';
  if(k==='mediterranean')return y<500?'classical':'medieval';
  if(k==='americaEarly')return 'mesoamerica';
  if(k==='andes')return 'andes';
  if(k==='ocean')return 'oceania';
  return y<1500?'medieval':y<1690?'renaissance':y<1800?'georgian':y<1914?'victorian':'interwar';
}
// ---- figures: half templates, mirrored. k outline, h/H hair, s skin, e eye, p cheek, a/A headwear, c/C cloth, d trim, t legs, o shoes ----
const PX_HEADS={
  short:['.....','..kkk','.khhh','khhHh','khhhh','khsss','ksses','kpsss','.ksss'],
  crop:['.....','..kkk','.khhh','khHhh','khsss','kssss','ksses','kpsss','.ksss'],
  bald:['.....','..kkk','.ksss','kssss','kssss','kssss','ksses','kpsss','.ksss'],
  topknot:['....k','...kh','..kkh','.khhh','khhHh','khsss','ksses','kpsss','.ksss'],
  bun:['...kk','..khh','.kkhh','.khhh','khhHh','khsss','ksses','kpsss','.ksss'],
  long:['.....','..kkk','.khhh','khHhh','khhhh','khhss','khses','khpss','khkss'],
  bob:['.....','..kkk','.khhh','khHhh','khhhh','khhss','khses','khpss','.kkss'],
  afro:['.kkkk','khhhh','khhhh','khhHh','khhhh','khsss','ksses','kpsss','.ksss'],
  tails:['.....','..kkk','kkhhh','khHhh','khhhh','khsss','kkses','khpss','khkss'],
  scarf:['.....','..kkk','.kaaa','kaaAa','kaaaa','kasss','kases','kapss','kakss'],
  turban:['..kkk','.kaaa','kaaAa','kaaaa','kkaaa','khsss','ksses','kpsss','.ksss'],
  helmet:['....k','..kka','.kaaa','kaaAa','kaaaa','kasss','kases','kpsss','.ksss'],
  hood:['.....','..kkk','.kaaa','kaaAa','kaass','kasss','kases','kapss','.kass'],
  nemes:['.....','..kkk','.kaaa','kaAaa','kaaaa','kasss','kAses','kapss','kAkss'],
};
const PX_BODIES={
  robe:['kcccd','kcCcc','kcCcc','.kCcc','..kok'],
  sash:['kcccd','kcCcc','kdddd','.kCcc','..kok'],
  shirt:['.kccd','kccCc','kscCc','..ktt','..kok'],
  dress:['.kccd','kccCc','.kcCc','kccCc','..kok'],
  bare:['.ksss','kssss','kssss','..kcc','..ksk'],
  wrap:['.kscc','kscCc','ksccc','..kCc','..ksk'],
  toga:['kccds','kcCcd','kcCcc','.kCcc','..ksk'],
  armor:['kaaad','kaAaa','ksccc','..ktt','..kok'],
  suit:['.kccd','kccCd','kscCc','..ktt','..kok'],
  child:['.kccd','.kcCc','..kok'],
  childBare:['.kssc','.kscc','..ksk'],
  baby:['.kccc','.kkkk'],
};
const PX_SKIN={'东亚':['#ffe0c4','#f8d0ac','#f0c49c'],'东南亚':['#e8b88c','#d8a478','#c8946a'],'南亚':['#d8a070','#c08a5c','#a8744c'],'西亚':['#f0c8a0','#e0b088','#d09c74'],
  '北非':['#e0b088','#c8946a','#b88058'],'东非':['#8a5a40','#74482f','#5f3a26'],'西非':['#7a4a32','#643a26','#52301f'],'欧洲':['#ffe4cc','#ffd8bc','#f4c8a8'],
  '美洲':['#d8a074','#c88c60','#e8b890'],'大洋洲':['#c08a5c','#a8744c','#d8a070']};
const PX_CLOTH={
  plain:['#f4ecd8','#e0d4b8','#c8b890','#a89878','#d8c8a8'],earth:['#a8744a','#8a6a44','#c49a6a','#7a5a3a','#b8946a'],
  bright:['#e85a5a','#4a8ad8','#f0b83a','#5ab86a','#b86ad8','#f08a4a','#3ab8b8'],soft:['#f4a6b8','#a8c8ec','#f8d88a','#b8e0a8','#d8b8ec','#ffc8a0'],
  deep:['#3a4a7a','#7a2a3a','#2a5a4a','#4a3a6a','#5a4a3a'],dark:['#3a3a48','#4a4a5a','#5a4a44','#2a3a54'],white:['#fbf7ee','#f0ece0'],
  royal:['#b8283a','#6a3aa8','#e8b830','#2a4aa8'],
};
// per culture: [male heads, female heads, male bodies, female bodies, cloth groups, hat chance list]
const PX_DRESS={
  stone:[['short','crop','long'],['long','tails'],['bare','wrap'],['wrap'],['earth'],[]],
  china:[['topknot'],['bun','long'],['robe','sash'],['robe','sash'],['plain','soft','deep'],[['conical',.25,'farm']]],
  qing:[['crop','bald'],['bun'],['robe','sash'],['robe','sash'],['deep','plain','soft'],[['conical',.25,'farm'],['skullcap',.3]]],
  republic:[['short','crop'],['bob','bun'],['robe','suit'],['dress','robe'],['deep','dark','plain','soft'],[]],
  korea:[['topknot'],['bun','long'],['robe'],['robe','dress'],['white','soft'],[['gat',.35]]],
  japan:[['topknot','crop'],['bun','long'],['sash'],['sash'],['deep','plain','soft'],[['conical',.2,'farm']]],
  india:[['short','turban'],['long','scarf'],['wrap','robe'],['robe','dress'],['bright','white'],[]],
  seasia:[['short','crop'],['long','bun'],['wrap','bare'],['dress','robe'],['bright','earth'],[['conical',.3,'farm']]],
  mesopotamia:[['short','long'],['long','scarf'],['wrap','toga'],['robe'],['plain','earth'],[]],
  persia:[['turban','short'],['scarf','long'],['robe','sash'],['robe'],['bright','deep'],[]],
  arab:[['turban','hood'],['scarf'],['robe'],['robe'],['white','plain','deep'],[]],
  ottoman:[['turban','short'],['scarf'],['robe','sash'],['robe'],['bright','deep'],[['fez',.3]]],
  swahili:[['crop','turban'],['scarf','bun'],['robe','wrap'],['dress','robe'],['white','bright'],[]],
  eastafrica:[['crop','bald'],['crop','bun'],['wrap','toga'],['dress','wrap'],['bright','earth'],[]],
  westafrica:[['crop','afro'],['afro','scarf'],['robe','wrap'],['dress'],['bright'],[]],
  egypt:[['short','crop','bald'],['long','bob'],['bare','wrap'],['dress'],['white'],[]],
  classical:[['short','crop'],['bun','long'],['toga'],['robe','toga'],['white','plain'],[]],
  medieval:[['short','bob','hood'],['long','scarf','hood'],['shirt','robe'],['dress'],['earth','deep','plain'],[]],
  renaissance:[['bob','short'],['bun','long'],['shirt','suit'],['dress'],['deep','royal','earth'],[['beret',.3]]],
  georgian:[['bob','short'],['bun','long'],['suit'],['dress'],['deep','soft','royal'],[['tricorn',.3]]],
  victorian:[['short','crop'],['bun'],['suit','shirt'],['dress'],['dark','deep'],[['tophat',.3],['flatcap',.25]]],
  interwar:[['short','crop'],['bob','bun'],['suit','shirt'],['dress'],['dark','deep','earth'],[['flatcap',.25],['fedora',.2]]],
  modern:[['short','crop'],['long','bob','tails','bun'],['shirt'],['shirt','dress'],['bright','soft','dark','white'],[['cap',.12]]],
  modernRural:[['short','crop'],['long','bob','scarf'],['shirt'],['shirt','dress'],['earth','bright','plain'],[['straw',.4]]],
  mesoamerica:[['short','long'],['long','tails'],['bare','wrap'],['dress'],['white','bright'],[['feather',.2]]],
  andes:[['short','bob'],['tails','long'],['robe','shirt'],['dress'],['bright','earth'],[['chullo',.4]]],
  oceania:[['afro','short','long'],['long','afro'],['bare','wrap'],['wrap','dress'],['earth','bright'],[['flower',.3]]],
};
const PX_HATS={ // drawn over the head; x offset from figure left, y offset from head top
  conical:[['....yy....','..yyyyyy..','yyyYYYYyyy'],0,2,{y:'#e8c878',Y:'#c8a458'}],
  straw:[['...yyyy...','...yYYy...','yyyyyyyyyy'],0,1,{y:'#f0d078',Y:'#b8433a'}],
  skullcap:[['...kkkk...','..kaaaak..'],0,1,{k:'#2a2430',a:'#3a3448'}],
  gat:[['...kkkk...','...kkkk...','kkkkkkkkkk'],0,0,{k:'#2a2430'}],
  fez:[['...rrrr...','...rrrr...'],0,0,{r:'#c8343a'}],
  beret:[['..aaaaa...','.aaaaaaa..'],0,1,{a:'#7a2a3a'}],
  tricorn:[['..kkkkkk..','kkkkkkkkkk'],0,1,{k:'#2a2430'}],
  tophat:[['...kkkk...','...kkkk...','...kkkk...','.kkkkkkkk.'],0,-1,{k:'#2a2430'}],
  flatcap:[['..aaaaaa..','.aaaaaaaaa'],0,1,{a:'#6a5a4a'}],
  fedora:[['...aaaa...','...AAAA...','.aaaaaaaa.'],0,0,{a:'#5a4a44',A:'#2a2430'}],
  cap:[['..aaaaaa..','.aaaaaaaaa'],0,1,{a:'#e85a5a'}],
  feather:[['.g.r.y.r.g','.g.r.y.r.g','..gggggg..'],0,-1,{g:'#3ab86a',r:'#e85a5a',y:'#f0b83a'}],
  chullo:[['...rrrr...','..ryyyyr..','.rrrrrrrr.'],0,1,{r:'#d8433a',y:'#f0b83a'}],
  flower:[['.t........','tyt.......','.t........'],1,3,{t:'#ff7aa8',y:'#ffe066'}],
  crown:[['..g.gg.g..','..gggggg..'],0,0,{g:'#f0c040'}],
  laurel:[['..g....g..','.g......g.'],0,2,{g:'#5ab86a'}],
  wig:[['..wwwwww..','.wwwwwwww.','wwww..wwww','ww......ww','ww......ww'],0,1,{w:'#f0ece4'}],
};
const PX_ITEMS={ // right-hand side
  hoe:[['.mm','.n.','.n.','.n.','.n.','.n.'],10,7,{m:'#9aa3a8',n:'#8a6a44'}],
  spear:[['.m.','.m.','.n.','.n.','.n.','.n.','.n.','.n.','.n.'],10,4,{m:'#c8d0d8',n:'#8a6a44'}],
  rod:[['...n','..n.','.n..','.n..','.n..','.n..'],9,7,{n:'#8a6a44'}],
  staff:[['.n.','.n.','.n.','.n.','.n.','.n.','.n.'],10,6,{n:'#8a6a44'}],
  book:[['kkk','kbk','kkk'],9,10,{k:'#3b2433',b:'#c8443a'}],
  fan:[['.kkk.','kfffk','kfFfk','.kfk.','..n..'],8,8,{k:'#3b2433',f:'#ffffff',F:'#dcd8e8',n:'#a0703f'}],
  brush:[['.k.','.n.','.n.'],10,9,{k:'#3b2433',n:'#a0703f'}],
  cane:[['kk.','.k.','.k.','.k.','.k.'],9,9,{k:'#6a4a30'}],
  sword:[['.m.','.m.','.m.','.m.','ggg','.n.'],10,6,{m:'#d8e0e8',g:'#e8b830',n:'#6a4a30'}],
  lyre:[['g.g','ggg','.g.'],9,9,{g:'#e8b830'}],
  ball:[['.w.','wkw','.w.'],9,11,{w:'#ffffff',k:'#3a3a44'}],
  flask:[['.w.','.w.','gGg','ggg'],9,9,{w:'#e4f0f8',g:'#6ad0a8',G:'#a8f0d0'}],
  slate:[['nnnn','nkwn','nwkn','nnnn'],9,10,{n:'#a0703f',k:'#2f3a34',w:'#f4f0e6'}], // a small chalk slate
  scroll:[['www','wkw','www'],9,10,{w:'#f4ecd8',k:'#8a6a44'}],
  palette:[['.nn','nrb','nny'],9,10,{n:'#c49a6a',r:'#e85a5a',b:'#4a8ad8',y:'#f0b83a'}],
  note:[['.kk','.k.','kk.'],10,8,{k:'#3b2433'}],
};
function pxFigure(p){
  const r=randomFor(p.id,0x7f3a91c5),culture=pxCulture(p),ageY=p.age/12,male=!p.female,H=p.historical,cat=H?.categoryIndex,occ=H?.occupation||'',role=p.role||'';
  const D=PX_DRESS[culture]||PX_DRESS.modern;
  const skin=pxPick(r,PX_SKIN[p.region]||PX_SKIN['欧洲']);
  const darkHair=p.region!=='欧洲'&&!(p.region==='美洲'&&['north','spanish'].includes(p.profile))&&!(p.region==='大洋洲'&&p.profile==='north');
  let hair=darkHair?pxPick(r,['#2a2228','#3a2a2a','#2a2228','#33262a']):pxPick(r,['#3a2a2a','#6a4630','#9a5236','#c89a4a','#e0c070','#b85a34','#4a3428']);
  const grayRoll=r();
  if(ageY>=68||ageY>=52&&grayRoll<(ageY-48)/22)hair=ageY>=66?'#eceaf0':'#a8a4b0';
  let head=pxPick(r,male?D[0]:D[1]),body=pxPick(r,male?D[2]:D[3]);
  const group=pxPick(r,D[4]);let cloth=pxPick(r,PX_CLOTH[group]);
  let trim=pxPick(r,['#fbf7ee','#f0c040','#3a4a7a','#b8283a','#fbf7ee']),legs=pxPick(r,['#4a6aa8','#5a4a44','#3a3a48','#8a7a5a']),accent=pxPick(r,PX_CLOTH.bright),hat=null,item=null;
  if(ageY>=40&&male&&!['bald','turban','hood','nemes','helmet','scarf','topknot'].includes(head)&&r()<(ageY-35)/90)head='bald';
  for(const [name,chance,cond] of D[5]){if(cond==='farm'&&!/农|耕|渔|牧/.test(role))continue;if(r()<chance){hat=name;break;}}
  if(culture==='georgian'&&male&&H&&cat!==3)hat='wig';
  // role
  const pre=p.year<1900;
  if(H){
    if(cat===2&&p.year<1800&&!['north','spanish'].includes(p.profile)){hat=culture==='classical'&&male?'laurel':'crown';if(culture==='egypt'&&male){head='nemes';hat=null;}cloth=pxPick(r,PX_CLOTH.royal);trim='#f0c040';if(body==='bare'||body==='wrap')body='robe';}
    else if(cat===3){if(pre){head='helmet';body='armor';item=culture==='china'||culture==='japan'||culture==='korea'?'spear':'sword';hat=null;}else{cloth=pxPick(r,['#5a6a4a','#4a5a7a','#6a6a5a']);hat='flatcap';}}
    else if(cat===5){cloth=pxPick(r,[...PX_CLOTH.plain,...PX_CLOTH.white,'#e8923a','#8a2a3a']);if(body!=='robe'&&body!=='toga')body='robe';item='staff';hat=null;}
    else if(cat===1){item='scroll';}
    else if(cat===4){item=pre?'scroll':null;}
    if(/SOCCER|BASKETBALL|TENNIS|ATHLETE|CRICKET|BOXER|SWIMMER|FOOTBALL/.test(occ)){body='shirt';cloth=pxPick(r,PX_CLOTH.bright);legs='#fbf7ee';item='ball';hat=null;}
    else if(/PAINTER|SCULPTOR|COMIC|ARCHITECT|DESIGNER/.test(occ))item='palette';
    else if(/COMPOSER|MUSICIAN|SINGER/.test(occ))item=culture==='classical'?'lyre':'note';
    else if(/WRITER|JOURNALIST|PHILOSOPHER|HISTORIAN/.test(occ))item=pre&&['china','qing','japan','korea','classical','medieval','arab','persia','india'].includes(culture)?'scroll':'book';
    else if(/CHEMIST|BIOLOGIST|PHYSICIAN/.test(occ))item=p.year<1600?'scroll':'flask'; // only lab sciences hold a flask
    else if(/PHYSICIST|INVENTOR|ENGINEER|MATHEMATICIAN|ASTRONOMER|COMPUTER/.test(occ)||cat===0&&!item)item=p.year<1600?'scroll':'slate';
    if(H.qid==='Q8581'||/诸葛亮/.test(p.name))item='fan';
  }else if(ageY>=14){
    if(/农|耕/.test(role))item='hoe';else if(/渔/.test(role))item='rod';else if(/兵|士卒|武士|卫|军/.test(role)){item='spear';if(pre&&p.year>-3000){head='helmet';body='armor';hat=null;}}
    else if(/牧|猎/.test(role))item=pre?'spear':'staff';else if(/书|学|师|文|僧|吏/.test(role)&&pre)item='scroll';
  }
  if(ageY>=70&&!item)item='cane';
  if(p.id===CHIANG_ID&&ageY>=24){head='bald';body='suit';cloth='#59634a';trim='#c5b28a';legs='#454d3b';hat=null;item=ageY>=70?'cane':null;}
  const buffett=p.id===BUFFETT_ID&&ageY>=24;
  if(buffett){head='crop';body='suit';cloth='#293c58';trim='#b83b50';legs='#2a344b';hat=null;item='book';}
  // assemble
  let rows,beard=false;
  if(ageY<1.5){rows=[...PX_HEADS.bald.slice(1),...PX_BODIES.baby];hat=null;item=null;head='bald';}
  else if(ageY<12){
    if(['helmet','turban','nemes','bald'].includes(head))head=male?'crop':'tails';if(head==='topknot'||head==='bun')head=male?'crop':'tails';
    rows=[...PX_HEADS[head],...(body==='bare'||body==='wrap'?PX_BODIES.childBare:PX_BODIES.child)];if(hat!=='conical'&&hat!=='straw')hat=null;item=null;
  }else{
    rows=[...PX_HEADS[head],...PX_BODIES[body]];
    beard=male&&ageY>=24&&r()<(['arab','persia','ottoman','mesopotamia','medieval','classical','china','victorian'].includes(culture)?.55:.2)+(ageY>=55?.2:0);
  }
  if(p.id===CHIANG_ID||buffett)beard=false;
  const full=rows.map(row=>row+[...row].reverse().join(''));
  if(buffett){
    full[5]='ksggssggsk';
    full[6]='ksgeggegsk';
    full[7]='ksggssggsk';
  }
  const headCloth=['scarf','hood','turban'].includes(head)?pxPick(r,[...PX_CLOTH[group],...PX_CLOTH.white]):head==='nemes'?'#e8b830':'#aab4c0';
  const pal={k:'#3b2433',h:hair,H:pxMix(hair,'#ffffff',.22),s:skin,S:pxMix(skin,'#b8604a',.25),e:'#3b2433',p:pxMix(skin,'#ff7a8a',.45),
    a:headCloth,A:head==='nemes'?'#3a5aa8':pxMix(headCloth,'#ffffff',.3),c:cloth,C:pxMix(cloth,'#3b2433',.16),d:trim,t:legs,o:'#5a4038'};
  if(body==='armor'){pal.a=head==='helmet'?'#aab4c0':'#aab4c0';pal.A='#d8e0e8';if(head!=='helmet'){pal.a='#aab4c0';}}
  if(buffett){pal.g='#514442';pal.s='#f2be94';pal.p='#d99479';}
  if(ageY<1.5)pal.h=skin;
  return {full,pal,hat,item,beard,hair,accent,culture,headRows:ageY<1.5?8:9,baby:ageY<1.5,ageY,headStyle:head};
}
// culture -> diorama. g: ground kind; mods: ground features; M/L/R: landmark choices for the back, left and right plots; props: small pieces.
const PX_SCENES={
  stone:{g:'g',mods:['pondL'],M:[['peak'],['hill',{tree:'pine'}]],L:['cave','tent'],R:['tent',['hill',{tree:'tree'}]],near:'fire',props:['rock','pine','tree','bush','flowers','rock'],amb:['bird','butterfly']},
  china:{g:'g',mods:['path','pondR','paddyL'],M:[['hill',{top:'#9ad0a0',tree:'pine'}],['wall',{n:9}],null],L:['eastHouse','pagoda'],R:['eastHouse','pagoda'],near:'lantern',props:['bamboo','pine','blossom','bamboo','rock','flowers'],water:['lotus'],amb:['petal','bird']},
  qing:{g:'g',mods:['plaza','path'],M:[null,['wall',{n:9}]],L:['eastHouse'],R:['pagoda','eastHouse'],near:'lantern',props:['pine','blossom','rock','lantern','tree'],amb:['bird'],house:{roof:'#c8a040',post:'#b8433a',wall:'#c8443a'}},
  republic:{g:'p',mods:['road'],M:[null],L:['brickHouse','eastHouse'],R:['rowHouse','eastHouse'],near:'lamp',props:['tree','lamp','pole','bush'],amb:['bird'],house:{roof:'#4a4a58',post:'#6a4a3a',wall:'#e0d8c8'}},
  korea:{g:'g',mods:['path','pondR'],M:[['hill',{tree:'pine'}],['peak',{c:'#8a9cb0',h:16}]],L:['eastHouse'],R:['pagoda','eastHouse'],near:'lantern',props:['pine','autumn','rock','pine','flowers'],water:['lotus'],amb:['leaf','bird'],house:{wall:'#f4ecd8',roof:'#5a5a64',post:'#7a4a34'}},
  japan:{g:'g',mods:['path','pondL'],M:[['peak',{c:'#8a9ac8',h:20}]],L:['eastHouse','torii'],R:['pagoda','eastHouse'],near:'lantern',props:['blossom','pine','blossom','bamboo','rock','flowers'],water:['lotus'],amb:['petal','bird'],house:{wall:'#f4ecd8',roof:'#4a4a5a',post:'#6a4a34'}},
  india:{g:'d',mods:['plaza','pondR'],M:[null],L:['shikhara','stupa'],R:['mudHouse','stupa'],near:'cow',props:['palm','tree','palm','bush','stall'],water:['lotus'],amb:['bird','butterfly'],mud:{wall:'#e8c8a0',awning:'#e85a5a'}},
  seasia:{g:'j',mods:['river','paddyR'],M:[['hill',{top:'#6cba5a',tree:'tree'}],null],L:['stilt','stupa'],R:['stilt'],near:'bush',props:['palm','palm','tree','bush','palm','flowers'],water:['reeds','lotus'],amb:['bird','butterfly']},
  mesopotamia:{g:'s',mods:['river','fieldR'],M:['ziggurat'],L:['mudHouse'],R:['mudHouse'],near:'well',props:['palm','palm','bush','rock','stall'],water:['reeds','boat'],amb:['bird','sand'],mud:{wall:'#dcc098'}},
  persia:{g:'s',mods:['plaza','pondR'],M:[['peak',{c:'#c8a888',h:15}],null],L:[['mosque',{minaret:false,dome:'#3ab0c0'}]],R:['ruins','mudHouse'],near:'well',props:['cypress','cypress','palm','bush','stall'],amb:['bird'],mud:{wall:'#e4cca0',awning:'#4a8ad8'}},
  arab:{g:'s',mods:['pondR'],M:[['pyramid',{s:2.6,c:'#e8cc90'}],null],L:[['tent',{c:'#e8e0d0',stripe:'#b8433a'}],'mudHouse'],R:['mosque','mudHouse'],near:'well',props:['palm','palm','rock','palm','stall'],water:['reeds'],amb:['sand','bird'],mud:{wall:'#e8d4a8',crenel:true}},
  ottoman:{g:'p',mods:['plaza'],M:[null],L:[['mosque',{wall:'#f0e8dc',dome:'#6a8ac8'}]],R:['mudHouse','brickHouse'],near:'stall',props:['cypress','tree','cypress','stall','lamp'],amb:['bird'],mud:{wall:'#f0e4d0',awning:'#d8433a'}},
  swahili:{g:'s',mods:['sea'],M:[null],L:['mudHouse'],R:['hut'],near:'stall',props:['palm','palm','palm','bush','rock'],amb:['bird'],mud:{wall:'#f4f0e4',crenel:true},boats:'#f4ecd8'},
  eastafrica:{g:'y',mods:['pondL'],M:[['hill',{top:'#dcc474',side:'#b08a5c'}],null],L:['hut'],R:['hut'],near:'cow',props:['acacia','acacia','bush','rock','baobab','cow'],amb:['bird'],hut:{wall:'#b8845a',roof:'#d8b060'}},
  westafrica:{g:'d',mods:['fieldL'],M:[null],L:['hut','mudHouse'],R:['hut'],near:'stall',props:['baobab','palm','bush','hut','tree'],amb:['bird','butterfly'],hut:{wall:'#c88a54',roof:'#e0b85a'},mud:{wall:'#c89868',crenel:true}},
  egypt:{g:'s',mods:['river','fieldR'],M:['pyramid'],L:['mudHouse','sphinx'],R:[['pyramid',{s:2.8}],'obelisk'],near:'obelisk',props:['palm','palm','bush','palm','rock'],water:['reeds','boat'],amb:['sand','bird'],mud:{wall:'#e8d4a8'}},
  classical:{g:'m',mods:['sea','plaza'],M:[null],L:['temple'],R:[['cottage',{wall:'#f8f4ec',roof:'#d8744a',timber:false,chimney:false}],'ruins'],near:'column',props:['cypress','tree','cypress','bush','rock'],amb:['bird'],boats:'#f4f0e6'},
  medieval:{g:'g',mods:['path','fieldR'],M:[['hill',{tree:'tree'}],null],L:['castle','church'],R:['cottage','windmill'],near:'haystack',props:['tree','tree','bush','haystack','well','flowers','cow'],amb:['bird','butterfly']},
  renaissance:{g:'g',mods:['plaza','path'],M:[['hill',{tree:'tree'}],null],L:['church'],R:[['cottage',{wall:'#f0e0c4',roof:'#c8644a'}],'windmill'],near:'well',props:['cypress','tree','bush','stall','flowers'],amb:['bird','butterfly']},
  georgian:{g:'g',mods:['path','fieldL'],M:[null],L:['church',['brickHouse',{wall:'#e8dcc8',roof:'#6a5a5a'}]],R:[['cottage',{wall:'#e8dcc8',roof:'#6a5a5a'}],'windmill'],near:'well',props:['tree','autumn','bush','haystack','flowers','cow'],amb:['bird','leaf']},
  victorian:{g:'k',mods:['road'],M:[null],L:['factory'],R:['rowHouse'],near:'lamp',props:['lamp','tree','lamp','pole'],amb:['bird']},
  interwar:{g:'k',mods:['road'],M:[null],L:['factory',['apartment',{h:11,wall:'#d8c8b0'}]],R:['rowHouse','brickHouse'],near:'lamp',props:['lamp','pole','tree','tree'],amb:['bird']},
  modern:{g:'p',mods:['road'],M:[['tower',{h:26,c:'#8a9ac8'}]],L:[['tower',{h:18}],'apartment'],R:[['tower',{h:21,c:'#6ab0b8'}],'apartment'],near:'lamp',props:['tree','lamp','bush','tree'],amb:['bird']},
  modernRural:{g:'g',mods:['fieldR','path'],M:[['hill',{tree:'tree'}],null],L:['farmhouse'],R:['barn'],near:'haystack',props:['pole','tree','haystack','cow','bush','flowers'],amb:['bird','butterfly']},
  mesoamerica:{g:'j',mods:['fieldL','pondR'],M:['stepPyramid'],L:['hut'],R:['hut'],near:'stall',props:['palm','cactus','palm','bush','tree'],amb:['bird','butterfly'],hut:{wall:'#e8dcc0',roof:'#c8a050'}},
  andes:{g:'m',mods:['path'],M:[['peak',{h:21}]],L:[['hut',{wall:'#a89a8a',roof:'#c8a868'}]],R:[['hill',{top:'#a8b888',side:'#8a7a64',cap:'#f4f6fa'}]],near:'llama',props:['cactus','llama','rock','bush','rock','llama'],amb:['bird']},
  oceania:{g:'s',mods:['sea'],M:[null],L:['hut'],R:['moai','hut'],near:'fire',props:['palm','palm','palm','bush','rock'],amb:['bird'],boats:'#e8c890',hut:{wall:'#c8a070',roof:'#d8b868'}},
};
const PX_SKIES=[[['#7ec8ff','#c9ecff'],6,'day'],[['#8fd3ff','#e4f6ff'],3,'day'],[['#5a4a98','#e87a7a','#ffcf8a'],3,'dusk'],[['#ffb8c8','#ffe4b8'],2,'dawn'],[['#141a44','#34407e'],2,'night']];
const PX_SLOTS=[[1,7],[7,1],[2,6],[6,2],[0,9],[9,0],[12,5],[5,12],[12,7],[7,12],[14,6],[6,14],[13,10],[10,13],[15,9],[9,15],[16,8],[8,16]];
function pxGroundKind(S,cx,cy){
  const m=S.mods||[];
  if(m.includes('sea')){if(cx+cy<=8)return 'w';if(cx+cy===9)return 's';}
  if(m.includes('river')&&(cx+cy===17||cx+cy===18))return 'w';
  if(m.includes('pondR')&&(cx-13.6)**2+(cy-6.8)**2<2.9)return 'w';
  if(m.includes('pondL')&&(cx-6.8)**2+(cy-13.6)**2<2.9)return 'w';
  if(m.includes('road')&&(cy===12||cy===13))return 'a';
  if(m.includes('plaza')&&Math.abs(cx-10)<=2&&Math.abs(cy-10)<=2)return S.g==='p'||S.g==='k'?'t':'p';
  if(m.includes('path')&&cx===10&&cy<10)return 't';
  if(cx>=12&&cy>=9&&cy<=14){if(m.includes('fieldR'))return 'f';if(m.includes('paddyR'))return 'r';}
  if(cy>=12&&cx>=6&&cx<=10){if(m.includes('fieldL'))return 'f';if(m.includes('paddyL'))return 'r';}
  return S.g;
}
function pxBuild(p){
  const F=pxFigure(p),S=PX_SCENES[F.culture]||PX_SCENES.modern,r=randomFor(p.id,0x49ca4fc1);
  let total=0;for(const s of PX_SKIES)total+=s[1];let roll=r()*total,sky=PX_SKIES[0];
  for(const s of PX_SKIES){if((roll-=s[1])<0){sky=s;break;}}
  const [stops,,time]=sky,dark=time==='night'?.3:0;
  const tint=time==='night'?c=>pxMix(c,'#22307a',.34):time==='dusk'?c=>pxMix(c,'#e8785a',.13):time==='dawn'?c=>pxMix(c,'#ffc8c0',.08):null;
  const d=new Uint8ClampedArray(PX_W*PX_H*4),T=pxBuffer(d,tint),anim=[],C={T,r,anim,dark,time};
  // sky behind the far edge of the land
  for(let y=0;y<16;y++){const t=y/15*(stops.length-1),i=Math.min(Math.floor(t),stops.length-2),f=t-i;
    for(let x=0;x<PX_W;x++){const q=f*3,lv=Math.min(1,(Math.floor(q)+(q-Math.floor(q)>PX_BAYER[(y%4)*4+x%4]/16?1:0))/3);T.raw(x,y,pxMix(stops[i],stops[i+1],lv));}}
  const sunX=r()<.5?7:76;
  if(time==='night'){T.oval(sunX,4,2,2,'#fff3b0');T.raw(sunX+1,3,'#141a44');}else T.oval(sunX,time==='day'?4:8,time==='day'?2:3,time==='day'?2:3,time==='day'?'#fff6c8':'#ffe9a8');
  const skyCopy=d.slice(0,16*PX_W*4);
  // ground
  const water=[],kinds=new Map(),kindAt=(cx,cy)=>{const k=cx*64+cy;let v=kinds.get(k);if(!v){v=pxGroundKind(S,cx,cy);kinds.set(k,v);}return v;};
  for(let y=0;y<PX_H;y++)for(let x=0;x<PX_W;x++){
    const u=(x+.5-ISO_OX)/4,v=(y+.5-ISO_OY)/2,gx=(u+v)/2,gy=(v-u)/2;if(gx<0||gy<0)continue;
    const cx=Math.floor(gx),cy=Math.floor(gy),fx=gx-cx,fy=gy-cy,kind=kindAt(cx,cy),G=PX_GROUND[kind];
    let c=(cx+cy)%2?G[1]:G[0];
    if(kind==='w'){
      if(fy<.34&&cy>0&&kindAt(cx,cy-1)!=='w'||fx<.34&&cx>0&&kindAt(cx-1,cy)!=='w')c=pxMix(PX_GROUND[S.g][2],'#5a4030',.45);
      else{water.push(y*PX_W+x);if((fy<.6&&cy>0&&kindAt(cx,cy-1)!=='w')||(fx<.6&&cx>0&&kindAt(cx-1,cy)!=='w'))c=G[2];}
    }else if(fx<.13||fy<.13)c=G[2];
    else if(kind==='f'&&Math.floor(gy*4)%2)c=G[2];
    else if(kind==='r'&&Math.floor(gx*4)%2===0&&Math.floor(gy*3)%2===0)c='#5aa878';
    else if(kind==='a'&&cy===12&&fy>.8&&Math.floor(gx*1.5)%2)c='#e8e4d8';
    else if(kind==='a'&&((cy===12&&fy<.26)||(cy===13&&fy>.8)))c='#b8b4ac';
    else if((kind==='g'||kind==='j'||kind==='m'||kind==='y')&&r()<.035)c=pxMix(G[0],'#ffffff',.2);
    else if((kind==='s'||kind==='d')&&r()<.03)c=pxMix(G[2],'#7a5a30',.2);
    T.set(x,y,c);
  }
  // back edge of the land: a thin lip against the sky
  for(let x=0;x<PX_W;x++){const y=Math.floor(Math.abs(x+.5-ISO_OX)/2+ISO_OY);if(y>=0&&y<PX_H)T.set(x,y,pxMix(PX_GROUND[S.g][0],'#ffffff',.25));}
  // landmarks and props, drawn back to front
  const list=[],taken=new Set();
  const put=(entry,gx,gy,depth)=>{if(!entry)return;const [name,o]=Array.isArray(entry)?entry:[entry,null];
    const opt=o||(name==='eastHouse'||name==='pagoda'?S.house:name==='mudHouse'?S.mud:name==='hut'?S.hut:undefined)||{};
    list.push([depth,()=>PX_OBJ[name](C,gx,gy,opt)]);return name;};
  const mid=pxPick(r,S.M),left=pxPick(r,S.L),right=pxPick(r,S.R);
  const midName=Array.isArray(mid)?mid[0]:mid;
  if(mid){if(midName==='wall')put(mid,0,3,3);else if(['pyramid','ziggurat','stepPyramid'].includes(midName))put(mid,3.3,3.3,8);else put(mid,4,4,8.5);}
  put(left,2,8,12);put(right,8,2,12.01);
  if(!mid)for(const [x,y] of[[5,5],[6,4],[4,6],[3,3]])if(r()<.7)put(pxPick(r,S.props.filter(n=>!['stall','cow','llama','haystack','well','lantern','lamp'].includes(n))),x,y,x+y);
  const small=n=>['stall','well','haystack','obelisk','moai','fire'].includes(n);
  if(S.near&&kindAt(12,9)!=='w')put(S.near,small(S.near)?12.1:12,small(S.near)?9.1:9,21);
  for(const [x,y] of PX_SLOTS){
    const kind=kindAt(x,y);
    if(kind==='w'){if(S.water&&r()<.7){const n=pxPick(r,S.water);put(n,x,y,x+y+.5);}continue;}
    if(kind==='a')continue;
    if(r()<(x+y>20?.62:.8)){let n=pxPick(r,S.props);if((kind==='f'||kind==='r')&&!['haystack','cow'].includes(n))continue;put(n,x,y,x+y+.5);}
  }
  if(S.mods?.includes('sea')){put(['boat',{sail:S.boats}],2+Math.floor(r()*2),4,1);if(r()<.6)put(['boat',{sail:S.boats}],5,1,1.1);}
  list.sort((a,b)=>a[0]-b[0]);for(const [,draw] of list)draw();
  // what is still open sky
  const skyMask=new Uint8Array(16*PX_W);for(let i=0;i<16*PX_W;i++)skyMask[i]=d[i*4]===skyCopy[i*4]&&d[i*4+1]===skyCopy[i*4+1]&&d[i*4+2]===skyCopy[i*4+2]?1:0;
  const skyPx=(B,x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<PX_W&&y>=0&&y<16&&skyMask[y*PX_W+x])B.raw(x,y,c);};
  const pre=[];
  if(time==='night'){const stars=[];for(let i=0;i<26;i++)stars.push([Math.floor(r()*PX_W),Math.floor(r()*14),r()*6]);
    pre.push((B,t)=>{for(const [x,y,ph] of stars){const k=Math.sin(t*1.8+ph);if(k>-.5)skyPx(B,x,y,k>.5?'#ffffff':'#a8b0e0');}});}
  else{const clouds=[[r()*90,2+Math.floor(r()*3),1.1],[r()*90,6+Math.floor(r()*4),.7]],cc=time==='day'?'#ffffff':'#ffe4d8';
    pre.push((B,t)=>{for(const [x0,y,sp] of clouds){const x=Math.floor((x0+t*sp)%(PX_W+26))-13;for(let i=0;i<10;i++){skyPx(B,x+i,y,cc);skyPx(B,x+i,y+1,cc);}for(let i=2;i<7;i++)skyPx(B,x+i,y-1,cc);for(let i=4;i<6;i++)skyPx(B,x+i,y-2,cc);}});}
  if(water.length){const hi=time==='night'?'#7a9ad8':'#b8e4f8',lo=tint?tint('#3f98c8'):'#3f98c8';
    pre.push((B,t)=>{const f=Math.floor(t*2.2);for(const n of water){const x=n%PX_W,y=(n/PX_W)|0,k=(x*3+y*11+f*5)%31;if(k<2)B.raw(x,y,hi);else if(k===9)B.raw(x,y,lo);}});}
  // ambient life
  const amb=(S.amb||[]).slice();if(time==='night'&&'gjmy'.includes(S.g))amb.push('firefly');
  for(const kind of amb){
    if(kind==='bird'&&time!=='night'){const n=1+Math.floor(r()*2),y0=3+r()*5,sp=4+r()*3,off=r()*100,dir=r()<.5?1:-1;
      anim.push((B,t)=>{for(let i=0;i<n;i++){let x=((off+t*sp+i*7)%(PX_W+20))-10;if(dir<0)x=PX_W-x;const y=Math.round(y0+i*2+Math.sin(t*1.3+i)*1.2),up=Math.floor(t*5+i)%2;x=Math.round(x);
        B.raw(x,y,'#3a3440');B.raw(x-1,y+(up?-1:0),'#3a3440');B.raw(x+1,y+(up?-1:0),'#3a3440');}});}
    else if(kind==='butterfly'&&time!=='night'){const pts=[[14+r()*14,30+r()*8],[56+r()*16,28+r()*10]],cs=['#ffffff','#ffd866','#ff9ab8'];
      anim.push((B,t)=>{pts.forEach(([x,y],i)=>{const px=x+Math.sin(t*.9+i*2)*5,py=y+Math.sin(t*1.7+i)*3,c=cs[i%3];B.raw(px,py,c);if(Math.floor(t*8+i)%2)B.raw(px+1,py-1,c);else B.raw(px-1,py-1,c);});});}
    else if(kind==='firefly'){const pts=[];for(let i=0;i<7;i++)pts.push([8+r()*68,20+r()*20,r()*6]);
      anim.push((B,t)=>{for(const [x,y,ph] of pts){if(Math.sin(t*2.2+ph)>0)B.raw(x+Math.sin(t*.6+ph)*3,y+Math.cos(t*.5+ph)*2,'#f8ff9a');}});}
    else if(kind==='petal'||kind==='leaf'){const pts=[];for(let i=0;i<7;i++)pts.push([r()*PX_W,r()*PX_H,.6+r()*.6]);const c=kind==='petal'?'#ffc0d8':'#f0a040';
      anim.push((B,t)=>{for(const [x,y,sp] of pts){B.raw((x+t*sp*3+Math.sin(t*2+y)*2)%PX_W,(y+t*sp*4)%PX_H,c);}});}
    else if(kind==='sand'){const pts=[];for(let i=0;i<5;i++)pts.push([r()*PX_W,22+r()*20,r()*9]);
      anim.push((B,t)=>{for(const [x,y,ph] of pts){const a=((t*.5+ph)%3);if(a<1){const px=(x+a*16)%PX_W;B.raw(px,y,'#fff0c8');B.raw(px+1,y,'#fff0c8');B.raw(px+2,y+(a>.5?-1:0),'#f8e4b0');}}});}
  }
  // the person
  const absent=p.historical?.qid==='Q9458';
  if(!absent){
    const x=37,ground=isoY(10.5,10.5),ft=dark?c=>pxMix(c,'#1a2050',.16):time==='dusk'?c=>pxMix(c,'#e8785a',.06):c=>c;
    T.shadow(x+5,ground,4);
    const map=pal=>Object.fromEntries(Object.entries(pal).map(([k,v])=>[k,ft(v)]));
    const pal=map(F.pal),palBlink={...pal,e:pal.s},rows=F.full,h=rows.length,legs=F.baby?0:Math.min(2,h-F.headRows);
    const upper=rows.slice(0,h-legs),lower=rows.slice(h-legs),hat=F.hat&&PX_HATS[F.hat],item=F.item&&PX_ITEMS[F.item],hair=ft(F.hair);
    const hatPal=hat&&map(hat[3]),itemPal=item&&map(item[3]),phase=(p.id%977)/97;
    anim.push((B,t0)=>{const t=t0+phase,bob=Math.floor(t*1.5)%2,blink=(t%3.7)<.16,y=ground-h+1;
      B.stamp(lower,x,y+h-legs,pal);B.stamp(upper,x,y+bob,blink?palBlink:pal);
      if(F.beard){const by=y+bob+F.headRows-1;for(let i=3;i<7;i++)B.raw(x+i,by,hair);B.raw(x+4,by+1,hair);B.raw(x+5,by+1,hair);}
      if(F.baby){B.raw(x+4,y+bob,'#3a2a2a');B.raw(x+5,y+bob,'#3a2a2a');}
      if(hat)B.stamp(hat[0],x+hat[1],y+bob+hat[2],hatPal);
      if(item)B.stamp(item[0],x+item[1],ground-13+item[2]+bob,itemPal);});
  }
  return {base:d,anim:[...pre,...anim],phase:(p.id%613)/61};
}
// ---- drawing and the shared clock ----
// Each card canvas is the scene's own 84x44 bitmap, scaled up by CSS. Nothing is shared between cards,
// so one card can never show another card's frame.
const pxFrameData=new Uint8ClampedArray(PX_W*PX_H*4),pxFrameBuffer=pxBuffer(pxFrameData);
function pxPaint(canvas,scene,t){
  if(canvas.width!==PX_W||canvas.height!==PX_H){canvas.width=PX_W;canvas.height=PX_H;}
  pxFrameData.set(scene.base);for(const step of scene.anim)step(pxFrameBuffer,t+scene.phase);
  const ctx=canvas.getContext('2d');
  canvas._pxImage??=ctx.createImageData(PX_W,PX_H);
  canvas._pxImage.data.set(pxFrameData);ctx.putImageData(canvas._pxImage,0,0);
}
const portraitCache=new Map(),pxLive=new Map();
let pxTimer=0;
const pxSeen=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{for(const e of entries){const live=pxLive.get(e.target);if(live)live.visible=e.isIntersecting;}}):null;
function pxTick(){
  const t=performance.now()/1000;
  for(const [canvas,live] of pxLive){
    if(!canvas.isConnected){pxLive.delete(canvas);pxSeen?.unobserve(canvas);continue;}
    live.gone=0;if(live.visible&&!document.hidden)pxPaint(canvas,live.scene,t);
  }
  if(!pxLive.size){clearInterval(pxTimer);pxTimer=0;}
}
function portrait(canvas,p){
  const key=`${p.id}:${p.age}`;let scene=portraitCache.get(key);
  if(!scene){scene=pxBuild(p);cachePut(portraitCache,key,scene,mobileRender?48:120);}
  pxPaint(canvas,scene,performance.now()/1000);
  trackPortrait(canvas,scene);
  return scene;
}
function trackPortrait(canvas,scene){
  if(motion.matches||pxLive.has(canvas))return;
  pxLive.set(canvas,{scene,visible:true,gone:0});pxSeen?.observe(canvas);
  if(!pxTimer)pxTimer=setInterval(pxTick,110);
}


/* ===================== presentation layer: 3D foil pack (WebGL, no assets) ===================== */
const EARTH_LAND=[
 [[-168,66],[-156,71],[-140,70],[-125,70],[-110,68],[-95,72],[-82,73],[-78,68],[-64,60],[-55,52],[-66,45],[-70,42],[-75,36],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,20],[-91,18],[-87,21],[-87,15],[-83,10],[-78,8],[-80,7],[-86,11],[-92,14],[-97,16],[-105,20],[-110,24],[-112,30],[-117,33],[-123,38],[-124,46],[-130,55],[-140,60],[-152,59],[-162,55],[-165,62]],
 [[-55,60],[-44,60],[-22,70],[-20,78],[-35,83],[-58,82],[-70,77],[-55,70]],
 [[-78,8],[-72,12],[-62,10],[-52,5],[-50,0],[-35,-6],[-38,-14],[-41,-22],[-48,-27],[-54,-34],[-58,-38],[-65,-42],[-68,-52],[-72,-53],[-75,-46],[-72,-36],[-71,-20],[-76,-14],[-81,-5],[-80,1]],
 [[-17,21],[-10,30],[-6,35],[10,37],[20,32],[32,31],[35,28],[38,18],[43,12],[51,12],[48,4],[40,-3],[40,-15],[35,-22],[32,-28],[27,-34],[19,-35],[15,-28],[12,-17],[13,-8],[9,0],[9,4],[-4,5],[-10,5],[-16,12]],
 [[-9,37],[-9,43],[-1,44],[-4,48],[2,51],[8,54],[8,57],[12,56],[5,60],[8,63],[15,69],[28,71],[40,67],[45,68],[60,69],[70,73],[90,76],[105,78],[115,74],[140,73],[160,70],[180,69],[180,65],[172,61],[162,58],[156,51],[142,54],[140,48],[132,43],[128,36],[126,34],[122,31],[121,25],[115,22],[108,21],[109,12],[105,9],[102,13],[99,8],[103,2],[101,6],[98,10],[97,17],[92,22],[87,21],[80,15],[78,8],[73,16],[72,21],[66,25],[57,25],[52,28],[48,30],[56,26],[59,22],[52,17],[45,13],[43,17],[39,22],[35,28],[34,31],[36,36],[30,37],[27,37],[23,36],[22,40],[19,42],[14,45],[18,40],[16,38],[12,42],[8,44],[3,43],[0,39],[-5,36]],
 [[114,-22],[122,-17],[130,-12],[136,-12],[137,-16],[142,-11],[146,-19],[153,-26],[151,-34],[146,-39],[140,-38],[135,-35],[129,-32],[123,-34],[115,-34]],
 [[-5,50],[1,51],[0,54],[-2,57],[-5,58],[-6,55],[-3,53],[-5,52]],[[-10,52],[-6,52],[-6,55],[-10,54]],[[-24,65],[-14,66],[-14,64],[-22,63]],
 [[130,32],[135,34],[140,36],[142,40],[141,43],[145,44],[143,42],[140,40],[138,36],[133,34]],[[44,-16],[50,-15],[47,-25],[44,-23]],
 [[109,1],[117,7],[118,1],[114,-4],[110,-2]],[[95,5],[104,-3],[106,-6],[100,-1]],[[106,-7],[114,-7],[114,-8],[106,-8]],[[131,-1],[141,-3],[150,-6],[146,-9],[138,-8],[132,-4]],
 [[173,-35],[178,-38],[175,-41],[171,-44],[167,-46],[170,-42],[173,-40]],[[120,18],[124,14],[126,8],[122,7],[120,14]],[[80,9],[82,7],[81,6],[80,7]],[[-84,22],[-75,20],[-78,22]],[[-74,19],[-68,18],[-71,20]],
];
let earthCanvas=null;
function paintEarth(){
  if(earthCanvas)return earthCanvas;
  const c=document.createElement('canvas');c.width=1024;c.height=512;
  const ctx=c.getContext('2d'),X=lon=>(lon+180)/360*1024,Y=lat=>(90-lat)/180*512,rng=randomFor(4543,0xea27);
  let g=ctx.createLinearGradient(0,0,0,512);
  g.addColorStop(0,'#0c3f8f');g.addColorStop(.3,'#0f58b8');g.addColorStop(.5,'#1668c9');g.addColorStop(.7,'#0f58b8');g.addColorStop(1,'#0c3f8f');
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
  const land=()=>{ctx.beginPath();for(const poly of EARTH_LAND){poly.forEach(([lon,lat],i)=>i?ctx.lineTo(X(lon),Y(lat)):ctx.moveTo(X(lon),Y(lat)));ctx.closePath();}ctx.rect(0,Y(-70),1024,60);};
  ctx.save();ctx.shadowColor='#4fb3f0';ctx.shadowBlur=9;ctx.fillStyle='#2f8fd8';land();ctx.fill();ctx.restore();
  ctx.save();land();ctx.clip();
  g=ctx.createLinearGradient(0,0,0,512);
  for(const [lat,color] of [[90,'#f4f8fb'],[74,'#e3ecec'],[66,'#7f9a78'],[56,'#3f7d46'],[42,'#5f9650'],[33,'#a9a866'],[25,'#d1b77b'],[17,'#b3a862'],[10,'#4f9648'],[0,'#2a7a3c'],[-12,'#4f9648'],[-22,'#b9a765'],[-30,'#c5ad72'],[-38,'#5c9450'],[-55,'#6f8f6a'],[-66,'#e9f0f2'],[-90,'#ffffff']])g.addColorStop((90-lat)/180,color);
  ctx.fillStyle=g;ctx.fillRect(0,0,1024,512);
  for(let i=0;i<2600;i++){ctx.fillStyle=rng()<.5?'rgba(20,60,25,.16)':'rgba(240,230,170,.12)';ctx.beginPath();ctx.ellipse(rng()*1024,rng()*512,1+rng()*5,1+rng()*3,rng()*3,0,TAU);ctx.fill();}
  ctx.restore();
  ctx.fillStyle='#f6fafc';ctx.fillRect(0,0,1024,Y(82));
  ctx.save();ctx.filter='blur(3px)';
  for(let i=0;i<150;i++){
    const lat=(rng()*2-1)*72,x=rng()*1024,w=14+rng()*46,h=2+rng()*7;
    ctx.fillStyle=`rgba(255,255,255,${.16+rng()*.42})`;
    for(const dx of [-1024,0,1024]){ctx.beginPath();ctx.ellipse(x+dx,Y(lat),w,h,(rng()-.5)*.5,0,TAU);ctx.fill();}
  }
  ctx.restore();
  return earthCanvas=c;
}
function drawGlobe2D(ctx,cx,cy,R,spin=1.9){
  const src=paintEarth().getContext('2d').getImageData(0,0,1024,512).data,size=Math.ceil(R*2),img=ctx.createImageData(size,size);
  const L=[-.5,-.62,.6],ct=Math.cos(.41),st=Math.sin(.41),ca=Math.cos(spin),sa=Math.sin(spin);
  for(let py=0;py<size;py++)for(let px=0;px<size;px++){
    const x=(px+.5-R)/R,y=-(py+.5-R)/R,r2=x*x+y*y;
    if(r2>1)continue;
    const z=Math.sqrt(1-r2),tx=x*ct-y*st,ty=x*st+y*ct,qx=tx*ca+z*sa,qz=-tx*sa+z*ca;
    const u=((Math.atan2(qx,qz)/TAU+.5)*1024|0)&1023,v=Math.min(511,(.5-Math.asin(ty)/Math.PI)*512|0),k=(v*1024+u)*4,o=(py*size+px)*4;
    const day=.3+.85*Math.max(0,Math.min(1,(x*L[0]-y*L[1]+z*L[2]+.25)/.8)),rim=Math.pow(1-z,2.4)*.7;
    img.data[o]=Math.min(255,src[k]*day*(1-rim)+128*rim);img.data[o+1]=Math.min(255,src[k+1]*day*(1-rim)+190*rim);img.data[o+2]=Math.min(255,src[k+2]*day*(1-rim)+255*rim);
    img.data[o+3]=255*Math.min(1,(1-Math.sqrt(r2))*R);
  }
  const tmp=document.createElement('canvas');tmp.width=tmp.height=size;tmp.getContext('2d').putImageData(img,0,0);
  ctx.drawImage(tmp,cx-R,cy-R);
}
// Each pack kind has its own night-sky palette: base gradient stops, then five nebula colours.
const PACK_SKIES={
  base:[['#2a2f74','#1a1c52','#0e1136'],['#7b52d6','#2f7fc0','#c25aa6','#3a4fd0','#5ad0d0']],
  africa:[['#5a2e3a','#3a1d2c','#1c0f1c'],['#e07a3a','#c2462e','#f0b04a','#8a3a6a','#f6d08a']],
  asia:[['#4a1f3c','#2c1430','#140b1e'],['#d6405a','#2fa58a','#f08aa6','#6a3aa6','#7ad6b8']],
  europe:[['#1f3f66','#142a4a','#0a1530'],['#3a8ad6','#6a5ad6','#7ad0e6','#2f5fb0','#c0d8ff']],
  americas:[['#1f4a46','#12302e','#081a1c'],['#2fc28a','#7a4ad6','#e6c04a','#2f7fa6','#8af0c0']],
  oceania:[['#0f4a5e','#0a3044','#051a28'],['#2fd6d0','#3a7ae6','#8af0e6','#1f9ab0','#d6fff8']],
  rare:[['#3a2458','#24163e','#120b22'],['#f0b43a','#b45ae6','#ffd97a','#7a3ac2','#ffe9b0']],
  gold:[['#8a5a14','#5e3a0c','#2e1c06'],['#ffd060','#f0a020','#fff0b0','#c87a18','#ffe9a0']],
  namesake:[['#5e2a3c','#42182a','#220a14'],['#ff9ab0','#ffc890','#ffe8ec','#c84a70','#ffd0d8']],
  past:[['#1c4a5e','#123244','#081a26'],['#7ae0e8','#b0a0ff','#e0fbff','#4a8ac8','#c8f4ff']],
};
function paintSpace(ctx,w,h,seed,kind='base'){
  const u=w/104,r=randomFor(seed,0x57a2c3),[base,neb]=PACK_SKIES[kind]??PACK_SKIES.base;
  let g=ctx.createLinearGradient(0,0,w*.6,h);
  g.addColorStop(0,base[0]);g.addColorStop(.5,base[1]);g.addColorStop(1,base[2]);
  ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  for(const [x,y,rad,c,a] of [[.18,.22,.6,neb[0],.45],[.88,.72,.62,neb[1],.38],[.62,.12,.42,neb[2],.24],[.22,.88,.5,neb[3],.32],[.8,.35,.3,neb[4],.14]]){
    const n=ctx.createRadialGradient(x*w,y*h,0,x*w,y*h,rad*w);n.addColorStop(0,rgba(c,a));n.addColorStop(1,rgba(c,0));ctx.fillStyle=n;ctx.fillRect(0,0,w,h);
  }
  const count=Math.round((w/u)*(h/u)*.034);
  for(let i=0;i<count;i++){const big=r()>.92;ctx.fillStyle=`rgba(255,255,255,${.25+r()*.75})`;ctx.beginPath();ctx.arc(r()*w,r()*h,(big?.32+r()*.3:.1+r()*.2)*u,0,TAU);ctx.fill();}
  for(let i=0;i<7;i++){
    const x=r()*w,y=r()*h,k=(.7+r()*1.3)*u;
    const glow=ctx.createRadialGradient(x,y,0,x,y,k*3);glow.addColorStop(0,'rgba(200,215,255,.5)');glow.addColorStop(1,'rgba(200,215,255,0)');ctx.fillStyle=glow;ctx.fillRect(x-k*3,y-k*3,k*6,k*6);
    ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(x,y-k*2);ctx.quadraticCurveTo(x,y,x+k*2,y);ctx.quadraticCurveTo(x,y,x,y+k*2);ctx.quadraticCurveTo(x,y,x-k*2,y);ctx.quadraticCurveTo(x,y,x,y-k*2);ctx.fill();
  }
}
const PACK_CHIPS={N:['#d9d1c1','#f3ede1','#5a5046'],R:['#1d4590','#4a86e6','#eef6ff'],SR:['#4f2796','#9c6cf0','#f8efff'],SSR:['#a86c0d','#f6d470','#3a2500'],UR:['#ff3d7f','#f5c400','#ffffff']};
function paintTierRow(ctx,cx,y,keys,scale=1){
  ctx.font=`750 ${3.3*scale}px Archive,sans-serif`;
  const pad=1.3*scale,gap=1.4*scale,h=4.8*scale,widths=keys.map(k=>ctx.measureText(k).width+pad*2);
  let x=cx-(widths.reduce((a,b)=>a+b,0)+gap*(keys.length-1))/2;
  keys.forEach((k,i)=>{
    const [a,b,ink]=PACK_CHIPS[k],w=widths[i];
    let g=ctx.createLinearGradient(x,0,x+w,0);
    if(k==='UR')['#ff3d7f','#ff9f0a','#f5c400','#18c98f','#2f9bff','#a855f7'].forEach((c,j,arr)=>g.addColorStop(j/(arr.length-1),c));
    else{g.addColorStop(0,a);g.addColorStop(.5,b);g.addColorStop(1,a);}
    ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,y-h/2,w,h,1);ctx.fill();
    ctx.fillStyle=ink;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(k,x+w/2,y+.2);
    x+=w+gap;
  });
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
}
// Packs drawn with a symbol instead of the globe, on a patterned ground instead of the night sky.
const SYMBOL_PACKS=new Set(['past','namesake']);
function paintPattern(ctx,w,h,kind){
  if(kind==='past'){ // 前世回忆: dusk teal and indigo, overlapping waves (seigaiha)
    let g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#16324f');g.addColorStop(.55,'#1d4b5e');g.addColorStop(1,'#0c1c30');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const R=8;ctx.lineWidth=.32;
    for(let row=0,y=-R;y<h+R;row++,y+=R*.5)for(let x=(row%2?R:0)-R;x<w+R;x+=R*2)for(let k=0;k<3;k++){
      ctx.strokeStyle=`rgba(150,230,235,${.16-k*.035})`;ctx.beginPath();ctx.arc(x,y,R-k*2.4,Math.PI,TAU);ctx.stroke();}
    const fog=ctx.createRadialGradient(52,64,4,52,64,48);fog.addColorStop(0,'rgba(190,240,250,.32)');fog.addColorStop(1,'rgba(190,240,250,0)');ctx.fillStyle=fog;ctx.fillRect(0,0,w,h);
    return;
  }
  // 同名之缘: rose red, a lattice of small four-petal flowers
  let g=ctx.createLinearGradient(0,0,w*.5,h);g.addColorStop(0,'#7a1f3d');g.addColorStop(.5,'#9c2a48');g.addColorStop(1,'#4a0f24');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const S=9;ctx.strokeStyle='rgba(255,205,215,.13)';ctx.lineWidth=.3;
  for(let x=-h;x<w+h;x+=S){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+h,h);ctx.stroke();ctx.beginPath();ctx.moveTo(x+h,0);ctx.lineTo(x,h);ctx.stroke();}
  for(let y=0;y<h+S;y+=S)for(let x=((y/S)%2?S/2:0);x<w+S;x+=S){
    ctx.fillStyle='rgba(255,215,190,.22)';for(let a=0;a<4;a++){ctx.beginPath();ctx.ellipse(x+Math.cos(a*Math.PI/2)*1.1,y+Math.sin(a*Math.PI/2)*1.1,.9,.55,a*Math.PI/2,0,TAU);ctx.fill();}
    ctx.fillStyle='rgba(255,230,160,.5)';ctx.beginPath();ctx.arc(x,y,.35,0,TAU);ctx.fill();}
  const glow=ctx.createRadialGradient(52,64,4,52,64,46);glow.addColorStop(0,'rgba(255,200,170,.3)');glow.addColorStop(1,'rgba(255,200,170,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
}
function paintSymbol(ctx,kind){
  const cx=52,cy=64.6;
  if(kind==='past'){ // an hourglass inside a ring of twelve hours
    ctx.strokeStyle='rgba(210,245,250,.85)';ctx.lineWidth=.6;ctx.beginPath();ctx.arc(cx,cy,23,0,TAU);ctx.stroke();
    ctx.lineWidth=.25;ctx.beginPath();ctx.arc(cx,cy,20.6,0,TAU);ctx.stroke();
    for(let i=0;i<12;i++){const a=i*Math.PI/6,big=i%3===0;ctx.fillStyle=big?'#ffe7a6':'rgba(210,245,250,.8)';ctx.beginPath();ctx.arc(cx+Math.sin(a)*21.8,cy-Math.cos(a)*21.8,big?.85:.45,0,TAU);ctx.fill();}
    const gold=ctx.createLinearGradient(cx-8,0,cx+8,0);gold.addColorStop(0,'#c8913a');gold.addColorStop(.5,'#ffe7a6');gold.addColorStop(1,'#b07a2a');
    ctx.fillStyle=gold;ctx.fillRect(cx-9,cy-15.5,18,2);ctx.fillRect(cx-9,cy+13.5,18,2);
    ctx.fillStyle='rgba(200,240,250,.22)';ctx.strokeStyle='rgba(225,250,255,.9)';ctx.lineWidth=.45;
    ctx.beginPath();ctx.moveTo(cx-7,cy-13.5);ctx.bezierCurveTo(cx-7,cy-4,cx-1.2,cy-2,cx-1,cy);ctx.bezierCurveTo(cx-1.2,cy+2,cx-7,cy+4,cx-7,cy+13.5);
    ctx.lineTo(cx+7,cy+13.5);ctx.bezierCurveTo(cx+7,cy+4,cx+1.2,cy+2,cx+1,cy);ctx.bezierCurveTo(cx+1.2,cy-2,cx+7,cy-4,cx+7,cy-13.5);ctx.closePath();ctx.fill();ctx.stroke();
    const sand=ctx.createLinearGradient(0,cy-10,0,cy+13);sand.addColorStop(0,'#ffd27a');sand.addColorStop(1,'#e8a040');ctx.fillStyle=sand;
    ctx.beginPath();ctx.moveTo(cx-5.2,cy-7.5);ctx.quadraticCurveTo(cx,cy-6,cx+5.2,cy-7.5);ctx.bezierCurveTo(cx+4,cy-3.5,cx+1,cy-1.6,cx,cy);ctx.bezierCurveTo(cx-1,cy-1.6,cx-4,cy-3.5,cx-5.2,cy-7.5);ctx.fill();
    ctx.fillRect(cx-.25,cy,.5,9.5);
    ctx.beginPath();ctx.moveTo(cx-6.6,cy+13.4);ctx.quadraticCurveTo(cx,cy+6.5,cx+6.6,cy+13.4);ctx.fill();
    for(const [x,y,s] of [[cx-15,cy-24,1],[cx+17,cy-19,.7],[cx+21,cy+18,.9],[cx-20,cy+15,.6]]){ctx.fillStyle='#e8fbff';ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.quadraticCurveTo(x,y,x+s*2,y);ctx.quadraticCurveTo(x,y,x,y+s*2);ctx.quadraticCurveTo(x,y,x-s*2,y);ctx.quadraticCurveTo(x,y,x,y-s*2);ctx.fill();}
    return;
  }
  // two golden rings bound by one red thread
  const ring=(x,c1,c2)=>{const g=ctx.createLinearGradient(x-11,cy-11,x+11,cy+11);g.addColorStop(0,c1);g.addColorStop(.5,'#fff4c8');g.addColorStop(1,c2);ctx.strokeStyle=g;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(x,cy,10.5,0,TAU);ctx.stroke();};
  ring(cx-6.5,'#e0a43a','#a8661c');ring(cx+6.5,'#f0b84a','#b87422');
  // re-draw the left ring over the right one at the top crossing so they interlock
  {const g=ctx.createLinearGradient(cx-17,cy-11,cx+4,cy+11);g.addColorStop(0,'#e0a43a');g.addColorStop(.5,'#fff4c8');g.addColorStop(1,'#a8661c');ctx.strokeStyle=g;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(cx-6.5,cy,10.5,-.65,.05);ctx.stroke();}
  ctx.strokeStyle='#ff3a4a';ctx.lineWidth=.75;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(cx-30,cy+20);ctx.bezierCurveTo(cx-24,cy+4,cx-14,cy+24,cx-6.5,cy+10.5);ctx.bezierCurveTo(cx,cy-2,cx+2,cy+18,cx+6.5,cy+10.5);ctx.bezierCurveTo(cx+14,cy-4,cx+22,cy+22,cx+30,cy+14);ctx.stroke();
  ctx.lineCap='butt';
  for(const [x,y,s] of [[cx-20,cy-20,1],[cx+20,cy-17,.8],[cx+2,cy-24,.6]]){ctx.fillStyle='#ffe2ea';ctx.beginPath();ctx.moveTo(x,y-s*2);ctx.quadraticCurveTo(x,y,x+s*2,y);ctx.quadraticCurveTo(x,y,x,y+s*2);ctx.quadraticCurveTo(x,y,x-s*2,y);ctx.quadraticCurveTo(x,y,x,y-s*2);ctx.fill();}
}
// ---- pack faces: every family of pack has its own look, and foil packs never look like plain ones ----
const PACK_ART={ // ground, emblem, ink, accent, shape
  cn:['#c4161c','#ffd84a','#b0121a','#ffd84a','disc'],jp:['#f3efe6','#d7263d','#ffffff','#d7263d','disc'],kr:['#f3efe6','#1f4fa3','#ffffff','#d7263d','disc'],
  in:['#f08a24','#ffffff','#138808','#1c3f94','disc'],pk:['#0b5d3b','#ffffff','#0b5d3b','#ffffff','diamond'],vn:['#d62a1e','#ffde3a','#c41f14','#ffde3a','diamond'],
  th:['#2d3a8c','#ffffff','#c8102e','#c8102e','band'],ph:['#1846a8','#ffd23f','#c8102e','#ffffff','disc'],id:['#d6202a','#ffffff','#d6202a','#ffffff','band'],
  tr:['#d81f2a','#ffffff','#d81f2a','#ffffff','disc'],ir:['#1f8a4c','#ffffff','#c8102e','#c8102e','band'],ar:['#0f6b4a','#f3ecd8','#0f6b4a','#1a1a1a','diamond'],
  eg:['#1c5fa8','#f0c860','#f0c860','#ffe9a0','disc'],ng:['#118a4e','#ffffff','#118a4e','#ffffff','band'],et:['#1c8a3c','#ffd23f','#d62a1e','#d62a1e','disc'],
  ke:['#1c6b3a','#c8102e','#ffffff','#1a1a1a','band'],gb:['#1c2f6e','#ffffff','#c8102e','#c8102e','diamond'],fr:['#1f3fa0','#ffffff','#e1343f','#e1343f','band'],
  de:['#1a1a1a','#ffce00','#1a1a1a','#c8102e','band'],it:['#128c4a','#ffffff','#cf2a36','#cf2a36','disc'],es:['#c8102e','#ffc400','#8a1020','#ffc400','band'],
  gr:['#1464b4','#ffffff','#1464b4','#ffffff','diamond'],ru:['#f1f1f1','#1c4fb0','#ffffff','#d62a1e','band'],us:['#1c2f6e','#ffffff','#c8102e','#c8102e','disc'],
  mx:['#e9d29c','#1c8a3c','#1c8a3c','#c8102e','diamond'],br:['#159a48','#ffd400','#1c3f94','#1c3f94','diamond'],pe:['#d62a1e','#ffffff','#d62a1e','#ffffff','disc'],
  au:['#14285a','#ffffff','#14285a','#c8102e','diamond'],
  kid:['#ffb53a','#ffffff','','#ff5f7a',''],youth:['#2f9bff','#ffffff','','#ffe066',''],elder:['#6b5a4a','#f3e6c8','','#c9a24a',''],women:['#e0558a','#ffffff','','#ffd0e0',''],men:['#2f6fd0','#ffffff','','#bfe0ff',''],
  genius:['#3a2a7a','#ffe066','','#c9c2e8',''],beauty:['#b03a6a','#ffe9f0','','#f6c84e',''],lucky:['#1c8a4c','#b9f27a','','#ffe066',''],strong:['#7a2a1a','#f0d9c0','','#c9a24a',''],happy:['#ff8a3a','#ffe066','','#7a3a08',''],warrior:['#3a3f4a','#e3e8f0','','#c8102e',''],
  africa:['#b5541e','#2a1408','#f6c56a','#f6c56a','disc'],asia:['#8c1f4a','#ffd0dc','#8c1f4a','#2fa58a','disc'],europe:['#234f8a','#e8f0ff','#234f8a','#f0c860','disc'],
  americas:['#1f6f8a','#ffd23f','#167a5c','#9bd45a','disc'],oceania:['#0e7f9a','#ffe9b0','#0e6a86','#bff6ff','disc'],
};
const ERA_ART={ancient:['#6a4124','#2b170c','#f0c987'],antiquity:['#147078','#082e34','#f4ead0'],medieval:['#6e1d3a','#2a0a18','#efd2a6'],earlymodern:['#27497a','#0c1c36','#f3e3bd'],modern:['#1d4a5c','#08202a','#8fecf6']};
const FOILS={
  blue:[['#bfe0ff','#5b93f0','#1f4db8','#7fb4ff','#cfe8ff','#3f73d8'],'#0f2a6e'],
  purple:[['#e2c8ff','#9a63ee','#4a1ba6','#b488fa','#ecd8ff','#7038d0'],'#2a0d5e'],
  gold:[['#ffe9a0','#eab53a','#a66a08','#f2cc5e','#ffefb8','#c98a18'],'#4a2c05'],
};
const JEWEL_PACKS=new Set(['superRare','mega','gold']);
function packLook(key){
  const name=String(key).split(':')[0],kind=packKind(key),base=name!=='superRare'&&name.endsWith('Rare')?name.slice(0,-4):name;
  const family=kind.famous?'famous':SYMBOL_PACKS.has(name)?'symbol':PACK_ART[base]?'nation':ERA_ART[base]?'era':JEWEL_PACKS.has(name)?'jewel':'globe';
  const foil=kind.famous?kind.shelf:name==='gold'?'gold':name==='superRare'||name==='mega'?'purple':kind.shelf==='blue'?'blue':null;
  return {name,base,kind,family,foil};
}
const packSpin=key=>{const look=packLook(key);return look.family==='symbol'?-999:look.family!=='globe'?-2000:look.kind.lon===null?-99:look.kind.lon*Math.PI/180;};
function paintFoil(ctx,w,h,tone,seed){
  const [stops]=FOILS[tone],r=randomFor(seed,0x51f0);
  const g=ctx.createLinearGradient(0,0,w,h);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  // prismatic bands
  const hues=['#ff7ad0','#7ad8ff','#fff3a0','#9dffd0','#c9a0ff'];
  ctx.save();ctx.globalCompositeOperation='soft-light';
  for(let i=0;i<14;i++){const x=-h+i*(w+h)/13,bw=3+r()*7;ctx.fillStyle=rgba(hues[i%hues.length],.5);ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+bw,0);ctx.lineTo(x+bw+h*.6,h);ctx.lineTo(x+h*.6,h);ctx.closePath();ctx.fill();}
  ctx.restore();
  for(let i=0;i<5;i++){const x=-h*.4+i*(w+h)/4;const s=ctx.createLinearGradient(x,0,x+16,0);s.addColorStop(0,'rgba(255,255,255,0)');s.addColorStop(.5,'rgba(255,255,255,.32)');s.addColorStop(1,'rgba(255,255,255,0)');ctx.save();ctx.transform(1,0,.6,1,0,0);ctx.fillStyle=s;ctx.fillRect(x-h*.3,0,16,h);ctx.restore();}
  for(let i=0;i<26;i++){const x=r()*w,y=r()*h,k=.5+r()*1.1;ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.moveTo(x,y-k*2);ctx.quadraticCurveTo(x,y,x+k*2,y);ctx.quadraticCurveTo(x,y,x,y+k*2);ctx.quadraticCurveTo(x,y,x-k*2,y);ctx.quadraticCurveTo(x,y,x,y-k*2);ctx.fill();}
}
function paintGround(ctx,w,h,c1,c2){
  const g=ctx.createLinearGradient(0,0,w*.3,h);g.addColorStop(0,c1);g.addColorStop(1,c2);ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  const v=ctx.createRadialGradient(w/2,h*.42,10,w/2,h*.42,h*.7);v.addColorStop(0,'rgba(255,255,255,.14)');v.addColorStop(1,'rgba(0,0,0,.22)');ctx.fillStyle=v;ctx.fillRect(0,0,w,h);
}
const shade=(hex,k)=>{const [r,g,b]=hexRgb(hex).map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k));return `rgb(${r},${g},${b})`;};
// One picture per country or continent, drawn around (0,0) inside ±30. c: main colour, a: accent.
const NATION_ICONS={
  kid(x,c,a,T){x.fillRect(-1.3,0,2.6,30);for(let i=0;i<4;i++){x.save();x.rotate(i*Math.PI/2);x.fillStyle=i%2?a:c;T.poly([[0,0],[0,-24],[15,-13]]);x.restore();}x.fillStyle=a;T.dot(0,0,3);},
  youth(x,c,a,T){T.poly([[-28,0],[29,-20],[4,26],[-2,8]]);x.fillStyle='rgba(0,0,0,.22)';T.poly([[29,-20],[4,26],[-2,8]]);x.strokeStyle=a;x.lineWidth=1.4;x.lineCap='round';x.setLineDash([3,4]);x.beginPath();x.moveTo(-30,24);x.quadraticCurveTo(-22,12,-10,14);x.stroke();x.setLineDash([]);},
  elder(x,c,a,T){x.beginPath();x.ellipse(-2,8,19,14,0,0,TAU);x.fill();T.poly([[14,2],[30,-8],[29,-2],[16,12]]);x.beginPath();x.ellipse(-2,-7,9,3,0,0,TAU);x.fill();T.dot(-2,-11,2.6);x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.arc(-22,7,8,.7,TAU-.9);x.stroke();x.fillStyle=a;x.fillRect(-17,3,30,2.4);x.strokeStyle=a;x.lineWidth=1.6;x.lineCap='round';for(const k of [-8,3]){x.beginPath();x.moveTo(k,-18);x.bezierCurveTo(k+5,-23,k-5,-27,k,-32);x.stroke();}},
  women(x,c,a,T){x.strokeStyle=c;x.lineWidth=6;x.lineCap='round';x.beginPath();x.arc(0,-10,14,0,TAU);x.stroke();x.beginPath();x.moveTo(0,4);x.lineTo(0,29);x.moveTo(-11,17);x.lineTo(11,17);x.stroke();},
  men(x,c,a,T){x.strokeStyle=c;x.lineWidth=6;x.lineCap='round';x.lineJoin='round';x.beginPath();x.arc(-6,8,14,0,TAU);x.stroke();x.beginPath();x.moveTo(4,-2);x.lineTo(23,-21);x.moveTo(9,-22);x.lineTo(23.5,-21.5);x.lineTo(23,-7);x.stroke();},
  genius(x,c,a,T){for(let i=0;i<7;i++){const q=Math.PI+i*Math.PI/6;x.strokeStyle=c;x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(Math.cos(q)*23,-8+Math.sin(q)*23);x.lineTo(Math.cos(q)*29,-8+Math.sin(q)*29);x.stroke();}T.dot(0,-8,16);T.poly([[-9,4],[9,4],[7,12],[-7,12]]);x.fillStyle=a;x.fillRect(-7,13,14,4);x.fillRect(-5,18.500,10,3.500);T.dot(0,24,3);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=1.5;x.beginPath();x.moveTo(-5,2);x.lineTo(-3,-8);x.lineTo(0,-3);x.lineTo(3,-8);x.lineTo(5,2);x.stroke();},
  beauty(x,c,a,T){x.fillStyle=a;x.beginPath();x.roundRect(-3.500,6,7,24,3.500);x.fill();x.beginPath();x.ellipse(0,-9,17,20,0,0,TAU);x.fill();x.fillStyle=c;x.beginPath();x.ellipse(0,-9,13,16,0,0,TAU);x.fill();x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.lineCap='round';x.beginPath();x.moveTo(-7,-14);x.lineTo(-1,-20);x.moveTo(-6,-6);x.lineTo(3,-15);x.stroke();},
  lucky(x,c,a,T){x.strokeStyle=c;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(0,4);x.quadraticCurveTo(4,20,-6,30);x.stroke();for(let i=0;i<4;i++){x.save();x.translate(0,-4);x.rotate(i*Math.PI/2+Math.PI/4);x.fillStyle=c;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-16,-6,-12,-24,0,-15);x.bezierCurveTo(12,-24,16,-6,0,0);x.fill();x.restore();}x.fillStyle=a;T.dot(0,-4,2.6);},
  strong(x,c,a,T){x.fillRect(-18,-2.800,36,5.600);for(const s of [-1,1]){x.fillStyle=c;x.beginPath();x.roundRect(s<0?-29:21,-15,8,30,2.500);x.fill();x.fillStyle=a;x.beginPath();x.roundRect(s<0?-21:16,-10.500,5,21,2);x.fill();}},
  happy(x,c,a,T){T.dot(0,0,25);x.fillStyle=a;T.dot(-9,-6,3.200);T.dot(9,-6,3.200);x.strokeStyle=a;x.lineWidth=3.200;x.lineCap='round';x.beginPath();x.arc(0,1,14,.25,Math.PI-.25);x.stroke();},
  warrior(x,c,a,T){for(const s of [-1,1]){x.save();x.rotate(s*.72);x.fillStyle=c;T.poly([[-3,-26],[0,-33],[3,-26],[3,10],[-3,10]]);x.fillStyle=a;x.fillRect(-10,10,20,3.600);x.fillStyle=c;x.fillRect(-2.200,13.600,4.400,10);T.dot(0,25.500,3);x.restore();}},
  cn(x,c,a,T){for(let i=0;i<3;i++){const w=22+i*13,y=-19+i*11;T.poly([[-w/2-4,y+5],[-w/2+3,y],[w/2-3,y],[w/2+4,y+5]]);x.fillRect(-w/2+2,y+5,w-4,6);}T.dot(0,-22,2.6);x.fillRect(-27,16,54,4);x.fillRect(-31,21,62,4);x.fillStyle=a;x.fillRect(-3,7,6,9);},
  jp(x,c,a,T){T.dot(0,-7,20);x.fillStyle='#1a1a1a';T.poly([[-29,-8],[29,-8],[25,-2],[-25,-2]]);x.fillRect(-21,3,42,4);x.fillRect(-17,-2,5,30);x.fillRect(12,-2,5,30);},
  kr(x,c,a,T){x.rotate(-.55);T.dot(0,0,23);x.fillStyle=a;x.beginPath();x.arc(0,0,23,Math.PI,TAU);x.arc(11.5,0,11.5,0,Math.PI);x.arc(-11.5,0,11.5,0,Math.PI,true);x.fill();},
  in(x,c,a,T){x.fillRect(-28,-12,4,30);x.fillRect(24,-12,4,30);T.dot(-26,-13,3);T.dot(26,-13,3);x.fillRect(-17,-3,34,21);T.dot(0,-8,11);T.dot(-12,-5,4.5);T.dot(12,-5,4.5);x.fillRect(-.8,-27,1.6,9);x.fillRect(-31,18,62,4);x.fillStyle=a;x.beginPath();x.moveTo(-5,18);x.lineTo(-5,8);x.quadraticCurveTo(0,0,5,8);x.lineTo(5,18);x.fill();},
  pk(x,c,a,T){T.crescent(-3,0,22,9,-4,18);T.star(11,-4,8);},
  vn(x,c,a,T){x.beginPath();x.moveTo(0,-18);x.lineTo(30,10);x.quadraticCurveTo(0,20,-30,10);x.closePath();x.fill();x.strokeStyle='rgba(0,0,0,.28)';x.lineWidth=.8;for(const k of [-.6,-.2,.2,.6]){x.beginPath();x.moveTo(0,-18);x.lineTo(k*30,13.5-Math.abs(k)*4);x.stroke();}x.strokeStyle=c;x.lineWidth=1.6;x.beginPath();x.moveTo(-14,14);x.quadraticCurveTo(0,34,14,14);x.stroke();},
  th(x,c,a,T){x.fillRect(-25,19,50,5);x.fillRect(-20,13,40,6);x.beginPath();x.moveTo(-15,13);x.quadraticCurveTo(-15,-6,-4,-8);x.lineTo(4,-8);x.quadraticCurveTo(15,-6,15,13);x.fill();T.poly([[-3.5,-8],[0,-32],[3.5,-8]]);x.fillStyle=a;x.fillRect(-15,8,30,2);x.fillRect(-5,-12,10,2);},
  ph(x,c,a,T){T.dot(0,0,11);for(let i=0;i<8;i++){x.save();x.rotate(i*Math.PI/4);T.poly([[-4,-14],[0,-28],[4,-14]]);x.restore();}},
  id(x,c,a,T){for(let i=0;i<4;i++)x.fillRect(-29+i*6.5,16-i*8,58-i*13,7);x.beginPath();x.moveTo(-7,-8);x.quadraticCurveTo(-7,-20,0,-22);x.quadraticCurveTo(7,-20,7,-8);x.fill();x.fillRect(-1,-30,2,9);},
  tr(x,c,a,T){x.beginPath();x.moveTo(-6,14);x.bezierCurveTo(-30,-2,-22,-30,0,-30);x.bezierCurveTo(22,-30,30,-2,6,14);x.closePath();x.fill();x.fillStyle=a;x.beginPath();x.moveTo(-3,13);x.bezierCurveTo(-13,-2,-10,-28,0,-30);x.bezierCurveTo(10,-28,13,-2,3,13);x.closePath();x.globalAlpha=.35;x.fill();x.globalAlpha=1;x.fillStyle=c;x.fillRect(-5,20,10,8);x.strokeStyle=c;x.lineWidth=.9;x.beginPath();x.moveTo(-6,14);x.lineTo(-5,20);x.moveTo(6,14);x.lineTo(5,20);x.stroke();},
  ir(x,c,a,T){x.beginPath();x.moveTo(-12,-26);x.lineTo(12,-26);x.quadraticCurveTo(14,6,28,26);x.lineTo(-28,26);x.quadraticCurveTo(-14,6,-12,-26);x.moveTo(-9,26);x.lineTo(-9,6);x.quadraticCurveTo(-9,-8,0,-14);x.quadraticCurveTo(9,-8,9,6);x.lineTo(9,26);x.closePath();x.fill('evenodd');x.fillStyle=a;x.fillRect(-12,-22,24,2.5);},
  ar(x,c,a,T){x.beginPath();x.ellipse(-2,8,18,9,0,0,TAU);x.fill();T.poly([[12,3],[31,-9],[30,-3],[15,13]]);T.poly([[-9,0],[-2,-11],[5,0]]);T.dot(-2,-12,2.2);T.poly([[-10,16],[6,16],[10,22],[-14,22]]);x.strokeStyle=c;x.lineWidth=2.4;x.beginPath();x.arc(-22,6,7,.6,TAU-.9);x.stroke();x.strokeStyle=a;x.lineWidth=1.2;x.beginPath();x.moveTo(30,-12);x.bezierCurveTo(36,-20,22,-22,28,-30);x.stroke();},
  eg(x,c,a,T){x.fillStyle=a;T.dot(19,-19,6.5);x.fillStyle=c;T.poly([[-6,-22],[25,20],[-31,20]]);T.poly([[16,-2],[31,20],[1,20]]);x.fillStyle='rgba(0,0,0,.25)';T.poly([[-6,-22],[25,20],[4,20]]);T.poly([[16,-2],[31,20],[21,20]]);},
  ng(x,c,a,T){T.poly([[-17,-15],[17,-15],[6,6],[11,26],[-11,26],[-6,6]]);x.fillStyle=a;x.beginPath();x.ellipse(0,-15,17,5.5,0,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=1;x.beginPath();for(let i=0;i<5;i++){x.moveTo(-15+i*7.5,-11);x.lineTo(-5+i*2.5,6);x.lineTo(-11+i*7.5,-11);}x.stroke();x.fillStyle='rgba(0,0,0,.4)';x.fillRect(-7,4.5,14,2.4);},
  et(x,c,a,T){x.beginPath();x.moveTo(-17,-4);x.lineTo(17,-4);x.quadraticCurveTo(17,20,0,20);x.quadraticCurveTo(-17,20,-17,-4);x.fill();x.beginPath();x.ellipse(0,24,23,3,0,0,TAU);x.fill();x.strokeStyle=c;x.lineWidth=3;x.beginPath();x.arc(19,5,6.5,-1.2,1.4);x.stroke();x.strokeStyle=a;x.lineWidth=2;x.lineCap='round';for(const k of [-7,2,11]){x.beginPath();x.moveTo(k-2,-10);x.bezierCurveTo(k+4,-16,k-6,-20,k,-28);x.stroke();}},
  ke(x,c,a,T){x.strokeStyle='#f3efe6';x.lineWidth=2.2;x.lineCap='round';for(const s of [-1,1]){x.beginPath();x.moveTo(-26*s,26);x.lineTo(24*s,-24);x.stroke();x.fillStyle='#f3efe6';T.poly([[24*s,-24],[29*s,-31],[20*s,-27]]);T.poly([[24*s,-24],[29*s,-31],[27*s,-20]]);}x.fillStyle=c;x.beginPath();x.moveTo(0,-28);x.quadraticCurveTo(19,-8,0,28);x.quadraticCurveTo(-19,-8,0,-28);x.moveTo(0,-28);x.bezierCurveTo(20,-14,20,14,0,28);x.bezierCurveTo(-20,14,-20,-14,0,-28);x.fill();x.fillStyle='#f3efe6';x.beginPath();x.ellipse(0,0,3.6,13,0,0,TAU);x.fill();x.fillStyle=a;T.dot(0,-19,2.4);T.dot(0,19,2.4);},
  gb(x,c,a,T){x.fillRect(-8,-10,16,36);x.fillRect(-10.5,-24,21,15);T.poly([[-10,-24],[10,-24],[1.2,-38],[-1.2,-38]]);x.fillRect(-13,26,26,3.5);x.fillStyle=a;T.dot(0,-16.5,5.6);x.fillStyle=c;T.dot(0,-16.5,4);x.strokeStyle=a;x.lineWidth=1;x.beginPath();x.moveTo(0,-16.5);x.lineTo(0,-19.5);x.moveTo(0,-16.5);x.lineTo(2.4,-15.6);x.stroke();x.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<4;i++)x.fillRect(-5.5+i*3,-4,1.4,26);},
  fr(x,c,a,T){x.beginPath();x.moveTo(-1.8,-32);x.lineTo(1.8,-32);x.quadraticCurveTo(4,2,20,28);x.lineTo(11,28);x.quadraticCurveTo(0,6,-11,28);x.lineTo(-20,28);x.quadraticCurveTo(-4,2,-1.8,-32);x.fill();x.fillRect(-7,-9,14,2.6);x.fillRect(-11.5,7,23,3.2);x.fillRect(-.6,-38,1.2,7);},
  de(x,c,a,T){x.fillRect(-29,-12,58,7);x.fillRect(-25,-16,50,4);x.fillRect(-7,-25,14,9);T.poly([[-4,-25],[0,-31],[4,-25]]);for(let i=0;i<6;i++)x.fillRect(-27+i*9.9,-5,4.5,25);x.fillRect(-31,20,62,4.5);},
  it(x,c,a,T){x.rotate(.1);x.fillRect(-10,-20,20,44);x.fillRect(-8,-28,16,8);x.fillStyle='rgba(0,0,0,.3)';for(let j=0;j<6;j++)for(let i=0;i<4;i++){x.beginPath();x.moveTo(-8.4+i*4.4,-13+j*7+4.6);x.lineTo(-8.4+i*4.4,-13+j*7+1.6);x.arc(-7+i*4.4,-13+j*7+1.6,1.4,Math.PI,0);x.lineTo(-5.6+i*4.4,-13+j*7+4.6);x.fill();}x.rotate(-.1);x.fillStyle=a;x.fillRect(-28,24,56,3);},
  es(x,c,a,T){x.rotate(.62);T.dot(0,13,13);T.dot(0,-2,9.5);x.fillRect(-2.4,-30,4.8,24);x.fillRect(-4,-37,8,8);x.fillStyle='rgba(0,0,0,.45)';T.dot(0,5,4);x.fillRect(-5,17,10,2.2);x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.5;for(const k of [-1.2,0,1.2]){x.beginPath();x.moveTo(k,-30);x.lineTo(k,18);x.stroke();}},
  gr(x,c,a,T){x.strokeStyle=c;x.lineWidth=2.6;for(const s of [-1,1]){x.beginPath();x.moveTo(4*s,-21);x.quadraticCurveTo(17*s,-22,11*s,-6);x.stroke();}x.beginPath();x.moveTo(-6,-27);x.lineTo(6,-27);x.lineTo(4.5,-17);x.bezierCurveTo(19,-10,16,14,4,22);x.lineTo(7,28);x.lineTo(-7,28);x.lineTo(-4,22);x.bezierCurveTo(-16,14,-19,-10,-4.5,-17);x.closePath();x.fill();x.fillStyle=a;x.globalAlpha=.55;x.fillRect(-13,-3,26,2);x.fillRect(-13,3,26,2);x.globalAlpha=1;},
  ru(x,c,a,T){x.fillRect(-5.5,-6,11,30);x.fillRect(-20,4,8,20);x.fillRect(12,4,8,20);x.fillRect(-27,24,54,4);T.onion(0,-10,8.5);x.fillRect(-.7,-34,1.4,7);x.fillStyle=a;T.onion(-16,1,6);T.onion(16,1,6);},
  us(x,c,a,T){T.poly([[-4,6],[4,6],[2.6,30],[-2.6,30]]);T.poly([[-13,-3],[13,-3],[7,7],[-7,7]]);x.fillRect(-14,-6,28,3.4);x.fillStyle=a;x.beginPath();x.moveTo(0,-34);x.bezierCurveTo(4,-24,13,-20,9,-9);x.bezierCurveTo(8,-6,-8,-6,-9,-9);x.bezierCurveTo(-12,-17,-4,-18,-4,-25);x.bezierCurveTo(-2,-23,-1,-28,0,-34);x.fill();},
  mx(x,c,a,T){x.beginPath();x.roundRect(-5.5,-28,11,54,5.5);x.fill();x.strokeStyle=c;x.lineWidth=8;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-5,8);x.lineTo(-18,8);x.lineTo(-18,-8);x.moveTo(5,0);x.lineTo(18,0);x.lineTo(18,-17);x.stroke();x.fillStyle=a;T.dot(0,-29,3);T.dot(18,-21,2.4);x.fillStyle='rgba(0,0,0,.3)';x.beginPath();x.ellipse(0,27,24,2.6,0,0,TAU);x.fill();},
  br(x,c,a,T){x.fillStyle=a;x.beginPath();x.moveTo(-31,30);x.quadraticCurveTo(0,6,31,30);x.fill();x.fillStyle=c;T.dot(0,-24,4.2);x.fillRect(-29,-17,58,5.6);T.poly([[-6,-17],[6,-17],[8.5,19],[-8.5,19]]);},
  pe(x,c,a,T){x.beginPath();x.roundRect(-18,0,28,13,5);x.fill();x.fillRect(-16,10,4,17);x.fillRect(-9,10,3.6,16);x.fillRect(0,10,3.6,16);x.fillRect(5.5,10,4,17);x.beginPath();x.roundRect(4,-22,7.5,28,3);x.fill();x.beginPath();x.roundRect(4,-28,15,8,3.4);x.fill();T.poly([[5,-27],[6.5,-35],[9.5,-27]]);T.dot(-18.5,3,3);x.fillStyle=a;x.fillRect(-12,0,15,7.5);x.fillStyle='rgba(0,0,0,.4)';T.dot(14.5,-25,1);},
  au(x,c,a,T){const sail=(px,h)=>{x.beginPath();x.moveTo(px,18);x.quadraticCurveTo(px-3,18-h*.95,px+h*.6,18-h);x.quadraticCurveTo(px+h*.42,18-h*.35,px+h*.8,18);x.closePath();x.fill();};sail(-30,22);sail(-17,34);sail(2,25);sail(14,15);x.fillRect(-31,18,62,4);x.strokeStyle=a;x.lineWidth=1.5;x.lineCap='round';x.beginPath();for(let i=0;i<4;i++){x.moveTo(-28+i*15,28);x.quadraticCurveTo(-24+i*15,24.5,-20+i*15,28);}x.stroke();},
  africa(x,c,a,T){x.fillStyle=a;T.dot(13,-13,11);x.fillStyle=c;T.poly([[-2.5,26],[2.5,26],[3.5,-2],[-3.5,-2]]);x.strokeStyle=c;x.lineWidth=2.4;x.lineCap='round';x.beginPath();x.moveTo(0,6);x.lineTo(-14,-8);x.moveTo(0,4);x.lineTo(14,-6);x.stroke();x.beginPath();x.ellipse(0,-9,28,7,0,0,TAU);x.fill();x.beginPath();x.ellipse(-9,-15,13,5,0,0,TAU);x.fill();x.fillRect(-31,26,62,2.4);},
  asia(x,c,a,T){x.fillStyle=a;x.beginPath();x.ellipse(0,20,29,6,0,0,TAU);x.fill();const petal=(r,l,w,col)=>{x.save();x.rotate(r);x.fillStyle=col;x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-w,-l*.4,-w*.7,-l*.8,0,-l);x.bezierCurveTo(w*.7,-l*.8,w,-l*.4,0,0);x.fill();x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=.6;x.stroke();x.restore();};x.translate(0,19);for(const r of [-1.25,1.25])petal(r,27,9,c);for(const r of [-.7,.7])petal(r,33,10,c);petal(0,38,11,c);},
  europe(x,c,a,T){T.poly([[-9,28],[9,28],[5,-6],[-5,-6]]);T.dot(0,-8,6);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(-2.5,18,5,10);x.fillStyle=a;x.translate(0,-8);x.rotate(.42);for(let i=0;i<4;i++){x.rotate(Math.PI/2);T.poly([[2,-1.2],[27,-1.2],[27,5.5],[6,5.5]]);x.fillRect(0,-1.2,27,1.6);}T.dot(0,0,2.4);},
  americas(x,c,a,T){x.beginPath();x.ellipse(0,-5,9.5,24,0,0,TAU);x.fill();x.fillStyle='rgba(0,0,0,.2)';for(let j=0;j<9;j++)for(let i=0;i<3;i++)T.dot(-5+i*5+(j%2?2.2:0)*.4,-24+j*5,.9);x.fillStyle=a;for(const s of [-1,1]){x.beginPath();x.moveTo(0,30);x.quadraticCurveTo(-25*s,16,-15*s,-12);x.quadraticCurveTo(-9*s,10,0,30);x.fill();}},
  oceania(x,c,a,T){x.beginPath();x.moveTo(-26,22);x.quadraticCurveTo(-2,6,24,22);x.fill();x.strokeStyle=c;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(-4,14);x.quadraticCurveTo(-6,-6,4,-16);x.stroke();x.lineWidth=2.6;for(const [ex,ey,cx2,cy2] of [[24,-12,16,-26],[-16,-12,-8,-26],[22,-24,12,-30],[-8,-28,0,-26],[10,-2,14,-14]]){x.beginPath();x.moveTo(4,-16);x.quadraticCurveTo(cx2,cy2,ex,ey);x.stroke();}x.strokeStyle=a;x.lineWidth=1.6;x.beginPath();for(let i=0;i<4;i++){x.moveTo(-30+i*16,28);x.quadraticCurveTo(-26+i*16,24.5,-22+i*16,28);}x.stroke();},
};
function paintNation(ctx,look){
  const [ground,c,,a]=PACK_ART[look.base],cx=52,cy=look.foil?68:62;
  const T={
    poly(p){ctx.beginPath();p.forEach(([px,py],i)=>i?ctx.lineTo(px,py):ctx.moveTo(px,py));ctx.closePath();ctx.fill();},
    dot(px,py,r){ctx.beginPath();ctx.arc(px,py,r,0,TAU);ctx.fill();},
    star(px,py,r){ctx.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5-Math.PI/2,k=i%2?r*.42:r;ctx.lineTo(px+Math.cos(q)*k,py+Math.sin(q)*k);}ctx.closePath();ctx.fill();},
    crescent(px,py,R,dx,dy,r){ctx.save();ctx.beginPath();ctx.rect(-60,-60,120,120);ctx.arc(px+dx,py+dy,r,0,TAU,true);ctx.clip('evenodd');T.dot(px,py,R);ctx.restore();},
    onion(px,py,r){ctx.beginPath();ctx.moveTo(px,py-2.3*r);ctx.bezierCurveTo(px+.3*r,py-1.3*r,px+1.45*r,py-.8*r,px+.8*r,py+.4*r);ctx.lineTo(px-.8*r,py+.4*r);ctx.bezierCurveTo(px-1.45*r,py-.8*r,px-.3*r,py-1.3*r,px,py-2.3*r);ctx.fill();},
  };
  if(look.foil){ // on foil the picture sits in a medallion of the country's own colour
    ctx.save();ctx.shadowColor='rgba(0,0,30,.45)';ctx.shadowBlur=6;ctx.shadowOffsetY=2;const g=ctx.createRadialGradient(cx-8,cy-10,3,cx,cy,33);g.addColorStop(0,shade(ground,.14));g.addColorStop(1,shade(ground,-.22));ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,31,0,TAU);ctx.fill();ctx.restore();
    ctx.strokeStyle='#ffffff';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(cx,cy,31,0,TAU);ctx.stroke();
  }else{const glow=ctx.createRadialGradient(cx,cy,4,cx,cy,44);glow.addColorStop(0,'rgba(255,255,255,.2)');glow.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=glow;ctx.fillRect(0,14,104,100);}
  ctx.save();ctx.translate(cx,cy);const k=look.foil?.74:1.06;ctx.scale(k,k);
  if(!look.foil){ctx.shadowColor='rgba(0,0,0,.3)';ctx.shadowBlur=3;ctx.shadowOffsetY=1.5;}
  ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineJoin='round';
  NATION_ICONS[look.base](ctx,c,a,T);
  ctx.restore();
}
function paintEraIcon(ctx,era,c){
  const cx=52,cy=62;ctx.fillStyle=c;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.lineJoin='round';ctx.lineCap='round';
  const glow=ctx.createRadialGradient(cx,cy,4,cx,cy,40);glow.addColorStop(0,rgba(c,.3));glow.addColorStop(1,rgba(c,0));ctx.fillStyle=glow;ctx.fillRect(0,18,104,90);ctx.fillStyle=c;
  if(era==='ancient'){ // a fire on crossed logs
    ctx.beginPath();ctx.moveTo(cx,cy-30);ctx.bezierCurveTo(cx+8,cy-18,cx+20,cy-10,cx+16,cy+6);ctx.bezierCurveTo(cx+14,cy+17,cx-14,cy+17,cx-16,cy+6);ctx.bezierCurveTo(cx-19,cy-4,cx-9,cy-8,cx-8,cy-18);ctx.bezierCurveTo(cx-4,cy-14,cx-2,cy-22,cx,cy-30);ctx.fill();
    ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.moveTo(cx,cy-10);ctx.bezierCurveTo(cx+9,cy-2,cx+8,cy+12,cx,cy+12);ctx.bezierCurveTo(cx-8,cy+12,cx-7,cy+2,cx,cy-10);ctx.fill();
    ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(cx-24,cy+16);ctx.lineTo(cx+24,cy+28);ctx.moveTo(cx+24,cy+16);ctx.lineTo(cx-24,cy+28);ctx.stroke();
  }else if(era==='antiquity'){ // a temple front
    ctx.beginPath();ctx.moveTo(cx,cy-30);ctx.lineTo(cx+30,cy-12);ctx.lineTo(cx-30,cy-12);ctx.closePath();ctx.fill();
    ctx.fillRect(cx-28,cy-9,56,4);for(let i=0;i<5;i++)ctx.fillRect(cx-25+i*11.5,cy-3,5,24);
    ctx.fillRect(cx-29,cy+22,58,4);ctx.fillRect(cx-33,cy+27,66,4);
  }else if(era==='medieval'){ // a castle
    const tower=(x,w,top)=>{ctx.fillRect(x,top+5,w,cy+30-top-5);for(let i=0;i<3;i++)ctx.fillRect(x+i*(w-4)/2,top,4,6);};
    tower(cx-30,16,cy-26);tower(cx+14,16,cy-26);tower(cx-14,28,cy-8);
    ctx.fillStyle='rgba(0,0,0,.45)';ctx.beginPath();ctx.moveTo(cx-6,cy+30);ctx.lineTo(cx-6,cy+16);ctx.arc(cx,cy+16,6,Math.PI,0);ctx.lineTo(cx+6,cy+30);ctx.fill();
    ctx.fillRect(cx-24,cy-12,4,8);ctx.fillRect(cx+20,cy-12,4,8);
  }else if(era==='earlymodern'){ // a ship under sail
    ctx.beginPath();ctx.moveTo(cx-30,cy+12);ctx.lineTo(cx+32,cy+12);ctx.quadraticCurveTo(cx+24,cy+28,cx+10,cy+28);ctx.lineTo(cx-16,cy+28);ctx.quadraticCurveTo(cx-26,cy+26,cx-30,cy+12);ctx.fill();
    ctx.fillRect(cx-1.5,cy-32,3,44);
    ctx.beginPath();ctx.moveTo(cx+4,cy-30);ctx.quadraticCurveTo(cx+30,cy-12,cx+26,cy+7);ctx.lineTo(cx+4,cy+7);ctx.closePath();ctx.fill();
    ctx.beginPath();ctx.moveTo(cx-4,cy-22);ctx.quadraticCurveTo(cx-24,cy-8,cx-22,cy+7);ctx.lineTo(cx-4,cy+7);ctx.closePath();ctx.fill();
    ctx.lineWidth=1.6;ctx.beginPath();for(let i=0;i<3;i++){ctx.moveTo(cx-36+i*24,cy+34);ctx.quadraticCurveTo(cx-30+i*24,cy+30,cx-24+i*24,cy+34);}ctx.stroke();
  }else{ // a skyline
    const b=[[cx-32,cy-2,12],[cx-18,cy-22,13],[cx-3,cy-10,11],[cx+10,cy-30,12],[cx+24,cy+2,10]];
    for(const [x,top,w] of b)ctx.fillRect(x,top,w,cy+30-top);
    ctx.fillRect(cx+15.2,cy-38,1.6,9);
    ctx.fillStyle='rgba(0,0,0,.4)';for(const [x,top,w] of b)for(let y=top+4;y<cy+26;y+=6)for(let k=0;k<2;k++)ctx.fillRect(x+2.2+k*(w-6.4),y,2,3);
  }
}
function paintJewel(ctx,name){
  const cx=52,cy=62,dark=name==='gold'?'#3a2206':'#1e0b45',rim=name==='gold'?'#ffe9a0':'#e9d2ff';
  ctx.save();ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=6;ctx.shadowOffsetY=2;
  const d=ctx.createRadialGradient(cx-8,cy-10,2,cx,cy,30);d.addColorStop(0,shade(dark,.25));d.addColorStop(1,dark);ctx.fillStyle=d;ctx.beginPath();ctx.arc(cx,cy,29,0,TAU);ctx.fill();ctx.restore();
  ctx.strokeStyle=rim;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(cx,cy,29,0,TAU);ctx.stroke();ctx.lineWidth=.4;ctx.beginPath();ctx.arc(cx,cy,25.6,0,TAU);ctx.stroke();
  if(name==='gold'){ // crown
    const g=ctx.createLinearGradient(0,cy-18,0,cy+16);g.addColorStop(0,'#fff3b8');g.addColorStop(.5,'#f5c64e');g.addColorStop(1,'#c9891a');ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(cx-19,cy+10);ctx.lineTo(cx-21,cy-10);ctx.lineTo(cx-10,cy);ctx.lineTo(cx,cy-17);ctx.lineTo(cx+10,cy);ctx.lineTo(cx+21,cy-10);ctx.lineTo(cx+19,cy+10);ctx.closePath();ctx.fill();
    ctx.fillRect(cx-19,cy+12,38,4.5);
    for(const [x,y] of [[cx-21,cy-11],[cx,cy-18],[cx+21,cy-11]]){ctx.beginPath();ctx.arc(x,y,2.6,0,TAU);ctx.fill();}
    ctx.fillStyle='#d7263d';ctx.beginPath();ctx.arc(cx,cy+3,2.6,0,TAU);ctx.fill();ctx.fillStyle='#2f7bff';for(const x of [cx-10,cx+10]){ctx.beginPath();ctx.arc(x,cy+5,1.8,0,TAU);ctx.fill();}
  }else if(name==='superRare'){ // a cut gem
    const P=[[cx-10,cy-16],[cx+10,cy-16],[cx+20,cy-5],[cx,cy+20],[cx-20,cy-5]],F=[['#ffffff','#d9b8ff',[0,1,5]],['#c79bff','#8a4df0',[1,2,5]],['#9a5cf5','#5a22c0',[2,3,5]],['#b98cff','#6a30d0',[3,4,5]],['#f1e2ff','#b98cff',[4,0,5]]],Q=[...P,[cx,cy-5]];
    for(const [a,b,idx] of F){const g=ctx.createLinearGradient(cx-20,cy-16,cx+20,cy+20);g.addColorStop(0,a);g.addColorStop(1,b);ctx.fillStyle=g;ctx.beginPath();idx.forEach((i,k)=>k?ctx.lineTo(...Q[i]):ctx.moveTo(...Q[i]));ctx.closePath();ctx.fill();}
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=.5;ctx.beginPath();P.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.stroke();
  }else{ // ten cards: a fan and the number
    for(const [a,c] of [[-.42,'#8a55e0'],[-.14,'#b888f8'],[.14,'#d9b8ff'],[.42,'#f7e8ff']]){ctx.save();ctx.translate(cx,cy+16);ctx.rotate(a);ctx.fillStyle=c;ctx.strokeStyle='#2a0d5e';ctx.lineWidth=.6;ctx.beginPath();ctx.roundRect(-7,-33,14,20,1.6);ctx.fill();ctx.stroke();ctx.restore();}
    ctx.font='750 17px Archive,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=2.4;ctx.strokeStyle='#1e0b45';ctx.strokeText('×10',cx,cy+10);ctx.fillStyle='#ffe9a0';ctx.fillText('×10',cx,cy+10);ctx.textAlign='left';ctx.textBaseline='alphabetic';
  }
}
const FAMOUS_REGION_EMBLEMS={
  europe:'M-7 2L-5-2-2-4-3-7 1-11 4-9 3-5 6-7 10-5 9 0 6 1 5 4 2 3 1 8-2 5-4 7-8 5Z M-8-5L-7-9-5-6-6-3Z',
  asia:'M-11-4L-7-7-2-6 1-9 7-8 11-5 8-2 7 2 4 5 2 3 4 8 2 9-2 3-4 7-8 4-11 1Z M8 3L10 0 11 2 9 5Z',
  americas:'M-10-9L-4-11 3-9 6-11 9-8 5-6 3-2-1 0 2 2 2 4-2 2-6-2-8-5Z M2 3L7 3 10 6 7 9 5 11 3 10 3 7 1 5Z',
};
function paintFamousEmblem(ctx,kind){
  const gold=kind.shelf==='gold',rim=gold?'#fff0b1':'#ebd7ff',ink=gold?'#4a2c05':'#2a0d5e';
  ctx.save();ctx.translate(52,63);
  const field=ctx.createRadialGradient(-8,-11,3,0,0,30);
  field.addColorStop(0,gold?'#9b5815':'#6938a3');field.addColorStop(1,ink);
  ctx.fillStyle=field;ctx.strokeStyle=rim;ctx.lineWidth=1.5;
  ctx.beginPath();ctx.arc(0,0,29,0,TAU);ctx.fill();ctx.stroke();
  ctx.lineWidth=.55;ctx.beginPath();ctx.arc(0,0,25.8,0,TAU);ctx.stroke();
  const relief=ctx.createLinearGradient(-12,-19,13,20);
  relief.addColorStop(0,'#ffffff');relief.addColorStop(.44,rim);relief.addColorStop(1,gold?'#cd8c35':'#a171e8');
  ctx.fillStyle=relief;
  ctx.beginPath();
  ctx.moveTo(-16,18);ctx.quadraticCurveTo(-14,12,-6,9);ctx.lineTo(-5,3);
  ctx.bezierCurveTo(-12,0,-13,-12,-7,-17);ctx.bezierCurveTo(-2,-22,7,-19,9,-13);
  ctx.lineTo(10,-7);ctx.lineTo(14,-3);ctx.lineTo(11,-1);ctx.lineTo(10,3);
  ctx.quadraticCurveTo(9,5,5,4);ctx.lineTo(5,10);ctx.quadraticCurveTo(14,12,17,18);
  ctx.closePath();ctx.fill();
  ctx.fillStyle=ink;ctx.beginPath();ctx.arc(7,-8,1,0,TAU);ctx.fill();
  ctx.fillStyle=rim;
  if(kind.region){
    ctx.fillStyle=ink;ctx.beginPath();ctx.arc(22,16,12.5,0,TAU);ctx.fill();ctx.stroke();
    ctx.translate(22,16);ctx.scale(.82,.82);ctx.fillStyle=rim;
    ctx.fill(new Path2D(FAMOUS_REGION_EMBLEMS[kind.region]));
  }else if(gold){
    for(const side of [-1,1]){
      ctx.save();ctx.scale(side,1);
      for(let i=0;i<5;i++){
        const angle=.55+i*.25;
        const x=22*Math.sin(angle),y=22*Math.cos(angle);
        ctx.beginPath();ctx.ellipse(x,y,1.15,3.25,angle-.6,0,TAU);ctx.fill();
      }
      ctx.restore();
    }
  }else{
    for(const x of [-19,19]){
      ctx.beginPath();ctx.moveTo(x,-9);ctx.lineTo(x+3,-5);ctx.lineTo(x,-1);ctx.lineTo(x-3,-5);ctx.closePath();ctx.fill();
    }
  }
  ctx.restore();
}
function paintFamousTitle(ctx,title,ink,back){
  const words=title.split(/\s+/),lines=[title];
  let size=8.5;
  ctx.font=`750 ${size}px Archive,sans-serif`;
  if(ctx.measureText(title).width>84&&words.length>1){
    let best=Infinity;
    for(let split=1;split<words.length;split++){
      const first=words.slice(0,split).join(' '),second=words.slice(split).join(' ');
      const width=Math.max(ctx.measureText(first).width,ctx.measureText(second).width);
      if(width<best){best=width;lines.splice(0,lines.length,first,second);}
    }
  }
  const width=Math.max(...lines.map(line=>ctx.measureText(line).width));
  if(width>84){size*=84/width;ctx.font=`750 ${size}px Archive,sans-serif`;}
  const center=back?77:106;
  if(!back){
    const w=Math.min(width,84)+10;
    ctx.fillStyle=rgba(ink,.93);ctx.strokeStyle='#ffffffbf';ctx.lineWidth=.5;
    ctx.beginPath();ctx.roundRect(52-w/2,96,w,21,4);ctx.fill();ctx.stroke();
  }
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=back?ink:'#ffffff';
  lines.forEach((line,i)=>ctx.fillText(line,52,center+(i-(lines.length-1)/2)*10));
  ctx.textAlign='left';ctx.textBaseline='alphabetic';
}
function paintLabel(canvas,back,flatGlobe,packKey=pack3d.packKey){
  const ctx=canvas.getContext('2d'),s=canvas.width/104,look=packLook(packKey),{name:kindName,kind,family,foil}=look;
  ctx.setTransform(s,0,0,s,0,0);
  if(foil)paintFoil(ctx,104,150,foil,back?11:7);
  else if(family==='symbol')paintPattern(ctx,104,150,kindName);
  else if(family==='nation')paintGround(ctx,104,150,PACK_ART[look.base][0],shade(PACK_ART[look.base][0],-.32));
  else if(family==='era')paintGround(ctx,104,150,ERA_ART[look.base][0],ERA_ART[look.base][1]);
  else paintSpace(ctx,104,150,back?11:7,kind.sky??kindName);
  const edge=foil?rgba(FOILS[foil][1],.62):'rgba(4,5,24,.4)',line=foil?'rgba(255,255,255,.9)':'rgba(225,232,255,.7)';
  for(const y of [0,137]){ctx.fillStyle=edge;ctx.fillRect(0,y,104,13);}
  ctx.fillStyle=line;ctx.fillRect(0,13,104,.35);ctx.fillRect(0,136.65,104,.35);
  ctx.textBaseline='alphabetic';
  if(foil){ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=.9;ctx.strokeRect(4.5,17.5,95,115);ctx.strokeStyle=rgba(FOILS[foil][1],.5);ctx.lineWidth=.35;ctx.strokeRect(6.3,19.3,91.4,111.4);}
  if(back){
    ctx.strokeStyle=line;ctx.lineWidth=.35;if(!foil)ctx.strokeRect(8,24,88,104);
    if(kind.famous)paintFamousTitle(ctx,tr(kind.name),FOILS[foil][1],true);
    else{ctx.fillStyle=foil?FOILS[foil][1]:'#ffffff';ctx.font='750 7px Archive,sans-serif';spacedText(ctx,tr(kind.name),52,78,2);}
    return;
  }
  if(family==='symbol')paintSymbol(ctx,kindName);
  else if(family==='nation')paintNation(ctx,look);
  else if(family==='era')paintEraIcon(ctx,look.base,ERA_ART[look.base][2]);
  else if(family==='jewel')paintJewel(ctx,kindName);
  else if(family==='famous')paintFamousEmblem(ctx,kind);
  else{let g=ctx.createRadialGradient(52,64.6,22,52,64.6,32);g.addColorStop(0,'rgba(120,190,255,.6)');g.addColorStop(1,'rgba(120,190,255,0)');ctx.fillStyle=g;ctx.fillRect(0,20,104,100);
    if(foil){ctx.fillStyle='#0a1638';ctx.beginPath();ctx.arc(52,64.6,26.5,0,TAU);ctx.fill();ctx.strokeStyle='#ffffff';ctx.lineWidth=1.2;ctx.stroke();}}
  if(flatGlobe&&family==='globe'){ctx.save();ctx.setTransform(1,0,0,1,0,0);drawGlobe2D(ctx,52*s,64.6*s,23.9*s,kind.lon===null?1.9:kind.lon*Math.PI/180);ctx.restore();}
  // name plate
  const title=tr(kind.name),count=tr(packCards(packKey)+'张');
  if(kind.famous)paintFamousTitle(ctx,title,FOILS[foil][1],false);
  else{
    const n=[...title].length;let size=n<=3?12:n===4?10.5:n===5?9:7.6,sp=n<=3?1.4:.5;
    ctx.font=`750 ${size}px Archive,sans-serif`;let tw=ctx.measureText(title).width+(n-1)*sp;
    while(tw>86&&size>5){size*=.92;sp=0;ctx.font=`750 ${size}px Archive,sans-serif`;tw=ctx.measureText(title).width;} // longer names in other languages
    ctx.fillStyle=foil?rgba(FOILS[foil][1],.86):'rgba(6,6,26,.5)';ctx.beginPath();ctx.roundRect(52-tw/2-5,100,tw+10,15,3);ctx.fill();
    if(foil){ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=.4;ctx.stroke();}
    ctx.fillStyle='#ffffff';ctx.textAlign='left';{let x=52-tw/2;for(const ch of title){ctx.fillText(ch,x,107.5+size*.36);x+=ctx.measureText(ch).width+sp;}}
  }
  // how many cards
  ctx.font='750 7px Archive,sans-serif';const cw=ctx.measureText(count).width+6;
  ctx.fillStyle='#ffffff';ctx.beginPath();ctx.roundRect(98-cw,17,cw,10.5,2.4);ctx.fill();
  ctx.fillStyle=foil?FOILS[foil][1]:'#1a1830';ctx.fillText(count,101-cw,25);
  paintTierRow(ctx,52,123.5,packTiers(packKey),kind.famous?1.65:1);
}
const PACK_VS=`
attribute vec3 aP;
uniform mat3 uM;uniform float uTear,uPass,uFly,uAspect,uKappa,uScale;
varying vec2 vUV;varying float vSide,vTheta;
const float HH=1.4423;const float V0=.118;
float pillow(vec2 uv){float x=abs(uv.x*2.-1.);float fu=pow(max(1.-x*x*x,0.),.7);float gv=smoothstep(.085,.22,uv.y)*smoothstep(.915,.78,uv.y);return .17*fu*gv+.004;}
void main(){
  vec2 uv=aP.xy;
  vec3 p=vec3(uv.x*2.-1.,(1.-2.*uv.y)*HH,aP.z*pillow(uv));
  float th=0.;
  if(uPass>.5){
    float px=uTear*2.-1.,yl=(1.-2.*V0)*HH,d=max(0.,px-p.x),k=max(uKappa,.001),h=p.y-yl;
    th=k*d;
    if(d>0.){p.xy=vec2(px,yl)+vec2(-sin(th)/k,(1.-cos(th))/k)+h*vec2(sin(th),cos(th));p.z+=d*.24;}
    p.xy+=uFly*vec2(1.5,2.4);p.z+=uFly*.9;
  }
  vTheta=th;vUV=uv;vSide=aP.z;
  vec3 q=uM*(p*uScale);
  float w=9.-q.z;
  gl_Position=vec4(q.x*4.333/uAspect,q.y*4.333,-q.z*.3,w);
}`;
const PACK_FS=`
precision highp float;
uniform sampler2D uTex,uTexB,uTexE;uniform mat3 uM;uniform float uTear,uPass,uTime,uAlpha,uSpin;uniform vec3 uGlow;
varying vec2 vUV;varying float vSide,vTheta;
const float HH=1.4423;const float V0=.118;
float tri(float x){return abs(fract(x)-.5)*2.;}
float pillow(vec2 uv){float x=abs(uv.x*2.-1.);float fu=pow(max(1.-x*x*x,0.),.7);float gv=smoothstep(.085,.22,uv.y)*smoothstep(.915,.78,uv.y);return .17*fu*gv+.004;}
vec2 globe(vec2 uv){return (vec2(uv.x*2.-1.,(1.-2.*uv.y)*HH)-vec2(0.,.2))/.46;}
float height(vec2 uv,float side){
  float h=pillow(uv);
  float seal=1.-smoothstep(.083,.092,uv.y)*smoothstep(.917,.908,uv.y);
  h+=seal*.0055*sin(uv.x*276.46);
  float dS=min(abs(uv.y-.09),abs(uv.y-.91));
  h+=(1.-seal)*.0024*sin(uv.x*58.+sin(uv.y*9.)*1.6)*exp(-dS*11.);
  h+=.0035*sin(uv.x*7.+uv.y*5.+sin(uv.y*11.)*2.);
  if(side>0.&&uSpin>-1500.){float r2=dot(globe(uv),globe(uv));if(r2<1.)h+=.21*sqrt(1.-r2);}
  return h;
}
void main(){
  vec2 uv=vUV;
  float zz=.011*tri(uv.x*26.);
  if(uv.y<zz||uv.y>1.-zz)discard;
  float jag=V0+.008*(tri(uv.x*23.7)-.5)+.005*(tri(uv.x*61.3+.3)-.5);
  bool strip=uv.y<jag;
  if(uPass<.5){if(strip&&uv.x<uTear)discard;}else{if(!strip||uv.x>uTear)discard;}
  float e=.0022;
  float hx=(height(uv+vec2(e,0.),vSide)-height(uv-vec2(e,0.),vSide))/(4.*e);
  float hy=-(height(uv+vec2(0.,e),vSide)-height(uv-vec2(0.,e),vSide))/(4.*e*HH);
  vec3 N=normalize(vec3(-hx,-hy,1.));
  if(uPass>.5){float c=cos(vTheta),s=sin(vTheta);N.xy=vec2(N.x*c+N.y*s,-N.x*s+N.y*c);}
  if(vSide<0.)N=-N;
  vec3 Nw=normalize(uM*N);
  bool inner=Nw.z<0.;
  if(inner)Nw=-Nw;
  vec3 alb=vSide>0.?texture2D(uTex,uv).rgb:texture2D(uTexB,vec2(1.-uv.x,uv.y)).rgb;
  vec3 L1=normalize(vec3(-.5,.75,.8)),L2=normalize(vec3(.75,.15,.5)),V=vec3(0.,0.,1.);
  float diff=.5+.5*max(dot(Nw,L1),0.)+.12*max(dot(Nw,L2),0.);
  float sp=pow(max(dot(Nw,normalize(L1+V)),0.),70.)*1.1+pow(max(dot(Nw,normalize(L2+V)),0.),22.)*.22;
  vec3 R=reflect(-V,Nw);
  float env=pow(.5+.5*sin(R.y*7.+R.x*3.5+1.2),7.)*.27+pow(.5+.5*sin(R.x*5.-R.y*2.+3.),10.)*.12;
  float fres=pow(1.-Nw.z,3.);
  vec3 col=alb*diff+(sp+env)*vec3(1.,.97,.92)+fres*vec3(.62,.68,1.)*.38;
  if(vSide>0.){
    vec2 e=globe(uv);float r=length(e);
    if(r<1.&&uSpin>-500.){
      vec3 n=vec3(e,sqrt(1.-r*r));
      vec3 t=vec3(n.x*.917-n.y*.399,n.x*.399+n.y*.917,n.z);
      float a=uSpin<-9.?uTime*.2+1.9:uSpin+.32*sin(uTime*.35);
      vec3 q=vec3(t.x*cos(a)+t.z*sin(a),t.y,-t.x*sin(a)+t.z*cos(a));
      vec3 tex=texture2D(uTexE,vec2(atan(q.x,q.z)/6.2832+.5,.5-asin(clamp(q.y,-1.,1.))/3.1416)).rgb;
      vec3 Ns=normalize(uM*n);if(Ns.z<0.)Ns=-Ns;
      float day=smoothstep(-.3,.55,dot(Ns,L1));
      float sea=step(tex.r*1.45,tex.b)*step(tex.g,tex.b);
      vec3 ec=tex*(.26+.9*day)+sea*pow(max(dot(Ns,normalize(L1+V)),0.),34.)*.7+pow(max(dot(Ns,normalize(L1+V)),0.),120.)*.5;
      ec=mix(ec,vec3(.5,.76,1.),pow(1.-Ns.z,2.3)*.8);
      col=mix(col,ec,smoothstep(1.,.965,r));
    }
  }
  if(inner)col=vec3(.74,.76,.9)*(.3+.45*diff)+uGlow*.75+sp*.3;
  float edge=smoothstep(.0055,.0,abs(uv.y-jag))*step(uv.x,uTear+.004);
  col=mix(col,vec3(.96,.95,1.),edge*.85);
  gl_FragColor=vec4(col*uAlpha,uAlpha);
}`;
// Bounded rendering caches and mobile GPU budget; no changes to card or reward generation.
const mobileRender=matchMedia('(pointer:coarse)').matches||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const renderDpr=()=>Math.min(devicePixelRatio||1,mobileRender?1.25:2,Math.sqrt((mobileRender?1100000:3500000)/Math.max(1,innerWidth*innerHeight)));
function cachePut(map,key,value,limit,dispose){if(map.has(key))map.delete(key);map.set(key,value);while(map.size>limit){const k=map.keys().next().value;const old=map.get(k);map.delete(k);if(dispose)dispose(old);}return value;}
function cacheGet(map,key){if(!map.has(key))return undefined;const v=map.get(key);map.delete(key);map.set(key,v);return v;}
const pack3d={packKey:'base:1',ok:false,gl:null,face:0,spin:1,fly:0,flyStart:0,glow:[.5,.55,.8],last:0,raf:0,count:0};
function initPack3d(){
  const canvas=byId('pack3d');
  try{
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
    if(!gl)return false;
    const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh;};
    const prog=gl.createProgram();
    gl.attachShader(prog,compile(gl.VERTEX_SHADER,PACK_VS));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,PACK_FS));
    gl.bindAttribLocation(prog,0,'aP');gl.linkProgram(prog);
    if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const NU=44,NV=72,verts=[];
    for(const side of [1,-1])for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){
      const u0=i/NU,u1=(i+1)/NU,v0=j/NV,v1=(j+1)/NV;
      verts.push(u0,v0,side,u1,v0,side,u1,v1,side,u0,v0,side,u1,v1,side,u0,v1,side);
    }
    pack3d.count=verts.length/3;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
    pack3d.u={};
    for(const name of ['uM','uTear','uPass','uFly','uAspect','uKappa','uScale','uTime','uAlpha','uGlow','uTex','uTexB','uTexE','uSpin'])pack3d.u[name]=gl.getUniformLocation(prog,name);
    pack3d.tex=[gl.createTexture(),gl.createTexture(),gl.createTexture()];
    gl.uniform1i(pack3d.u.uTex,0);gl.uniform1i(pack3d.u.uTexB,1);gl.uniform1i(pack3d.u.uTexE,2);
    gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,pack3d.tex[2]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,paintEarth());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
    pack3d.gl=gl;pack3d.canvas=canvas;pack3d.ok=true;
    paintPackTextures();
    if(!canvas._recoverBound){canvas._recoverBound=true;canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();pack3d.ok=false;showPackFallback();});canvas.addEventListener('webglcontextrestored',()=>{if(initPack3d()){hidePackFallback();wakePack();}});}
    return true;
  }catch(error){pack3d.ok=false;return false;}
}
// Painted pack labels (front, back), kept for the packs the player owns so a swap never has to paint mid-animation.
const packLabels=new Map();
function packLabelPair(key){
  let pair=cacheGet(packLabels,key);
  if(!pair){pair=[false,true].map(back=>{const c=document.createElement('canvas');c.width=c.height=1024;paintLabelSquare(c,back,key);return c;});cachePut(packLabels,key,pair,mobileRender?4:6);}
  return pair;
}
let labelWarmTimer=0;
function warmPackLabels(keys){
  clearTimeout(labelWarmTimer);
  if(document.hidden)return;
  const warm=[pack3d.packKey,...keys.filter(k=>k!==pack3d.packKey)].slice(0,4);
  const next=()=>{
    if(document.hidden||screen!=='home')return;
    if(opening||grip||swapping||chestBusy||dialog.open||performance.now()<miniInputUntil){labelWarmTimer=setTimeout(next,300);return;}
    const key=warm.find(k=>!packLabels.has(k));
    if(key){packLabelPair(key);labelWarmTimer=setTimeout(next,220);return;}
  };
  labelWarmTimer=setTimeout(next,1000);
}
function uploadPackTexture(gl,tex,source){
  gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,source);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
}
function paintPackTextures(){
  if(!pack3d.ok){if(pack3d.fallback)showPackFallback();return;}
  const gl=pack3d.gl,pair=packLabelPair(pack3d.packKey);
  [false,true].forEach((back,i)=>{
    const c=pair[i];
    gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,pack3d.tex[i]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  });
}
function paintLabelSquare(square,back,key=pack3d.packKey){
  const label=document.createElement('canvas');label.width=Math.round(square.width*.8125);label.height=Math.round(square.width*1.171875);
  paintLabel(label,back,false,key);
  square.getContext('2d').drawImage(label,0,0,square.width,square.height);
}
function showPackFallback(){const c=byId('pack3d');if(!pack3d.fallback){const img=document.createElement('img');img.className='pack-fallback';img.alt='';c.insertAdjacentElement('afterend',img);pack3d.fallback=img;}pack3d.canvas=c;pack3d.fallback.src=packThumb(pack3d.packKey);pack3d.fallback.hidden=false;c.style.visibility='hidden';}
function hidePackFallback(){if(pack3d.fallback){pack3d.fallback.remove();pack3d.fallback=null;}byId('pack3d').style.visibility='';}
function sizePack3d(){
  if(!pack3d.ok)return;
  const c=pack3d.canvas,dpr=Math.min(window.devicePixelRatio||1,2);
  const w=Math.round(c.clientWidth*dpr),h=Math.round(c.clientHeight*dpr);
  if(w&&h&&(c.width!==w||c.height!==h)){c.width=w;c.height=h;}
}
function drawPack3d(now){
  const gl=pack3d.gl,u=pack3d.u,c=pack3d.canvas;
  sizePack3d();
  if(!c.width||!c.height)return;
  const t=now/1000,dt=Math.min(.05,Math.max(0,(now-pack3d.last)/1000));pack3d.last=now;
  const still=motion.matches;
  const target=grip||progress>0||opening?1:0;
  pack3d.face+=(target-pack3d.face)*(still?1:1-Math.exp(-dt*11));
  pack3d.spin*=still?0:Math.exp(-dt*3.4);
  if(pack3d.spin<.001)pack3d.spin=0;
  const loose=1-pack3d.face;
  const yaw=(still?0:.44*Math.sin(t*.85))*loose-6.2*pack3d.spin*pack3d.spin;
  const pitch=(still?0:.09*Math.sin(t*.6+1)-.05)*loose,roll=-.07*loose;
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);
  // M = Ry * Rx * Rz, column-major
  const m=[cy*cz+sy*sx*sz,cx*sz,-sy*cz+cy*sx*sz, -cy*sz+sy*sx*cz,cx*cz,sy*sz+cy*sx*cz, sy*cx,-sx,cy*cx];
  pack3d.fly=pack3d.flyStart?Math.min(1,Math.pow((now-pack3d.flyStart)/430,1.4)):0;
  gl.viewport(0,0,c.width,c.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix3fv(u.uM,false,m);
  gl.uniform1f(u.uAspect,c.width/c.height);gl.uniform1f(u.uTear,progress);gl.uniform1f(u.uKappa,.55+1.25*progress);
  gl.uniform1f(u.uScale,1-.45*pack3d.spin);gl.uniform1f(u.uTime,t);
  gl.uniform1f(u.uSpin,packSpin(pack3d.packKey));
  const shine=Math.min(1,progress*3);
  gl.uniform3f(u.uGlow,pack3d.glow[0]*shine,pack3d.glow[1]*shine,pack3d.glow[2]*shine);
  gl.uniform1f(u.uPass,0);gl.uniform1f(u.uFly,0);gl.uniform1f(u.uAlpha,1);
  gl.drawArrays(gl.TRIANGLES,0,pack3d.count);
  if(progress>0&&pack3d.fly<1){
    gl.uniform1f(u.uPass,1);gl.uniform1f(u.uFly,pack3d.fly);gl.uniform1f(u.uAlpha,1-pack3d.fly);
    gl.drawArrays(gl.TRIANGLES,0,pack3d.count);
  }
}
/* light and motes pouring out of the torn mouth, drawn behind the pack */
const MOUTH_COLORS=[['#c9d3e6','#e6ecf6','#a9b7d0'],['#2f7bff','#6fb0ff','#9ccbff'],['#8b4dff','#b98cff','#ff6fd0'],['#ff9f0a','#ffc93c','#ff7a1a'],['#ff3d7f','#ff9f0a','#ffd60a','#22d39a','#2f9bff','#a855f7']];
let motes=[],moteLast=0,moteBurst=0;
function drawMouthLight(now){
  const c=byId('ribbons'),ctx=c.getContext('2d'),dpr=Math.min(window.devicePixelRatio||1,2);
  const w=Math.round(c.clientWidth*dpr),h=Math.round(c.clientHeight*dpr);
  if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,c.clientWidth,c.clientHeight);
  const dt=Math.min(.05,Math.max(0,(now-moteLast)/1000));moteLast=now;
  if(motion.matches||(progress<=0&&!motes.length))return;
  const box=c.getBoundingClientRect(),pr=pouch.getBoundingClientRect();
  const colors=MOUTH_COLORS[glowTier()],burst=pack3d.flyStart?Math.min(1,(now-pack3d.flyStart)/420):0,eb=1-Math.pow(1-burst,3);
  const x0=pr.x-box.x+pr.width*.04,x1=pr.x-box.x+pr.width*Math.max(.1,progress*.97),y=pr.y-box.y+pr.height*.135;
  if(progress>0){
    const shine=Math.min(1,progress*3)*(1-burst*.5),rays=11,span=x1-x0;
    for(let i=0;i<rays;i++){
      const f=(i+.5)/rays,bx=x0+span*f,color=colors[i%colors.length];
      const angle=-Math.PI/2+(f-.5)*(.55+eb*1.5)+Math.sin(now*.0014+i*2.1)*.07;
      const length=pr.height*(.3+.55*progress)*(1+.25*Math.sin(now*.003+i*1.7))+eb*innerHeight*.9;
      const dx=Math.cos(angle),dy=Math.sin(angle),near=span/rays*.6,far=near+length*(.07+eb*.05);
      const g=ctx.createLinearGradient(bx,y,bx+dx*length,y+dy*length);
      g.addColorStop(0,rgba(color,.62*shine));g.addColorStop(.35,rgba(color,.3*shine));g.addColorStop(1,rgba(color,0));
      ctx.fillStyle=g;ctx.beginPath();
      ctx.moveTo(bx+dy*near,y-dx*near);ctx.lineTo(bx+dx*length+dy*far,y+dy*length-dx*far);ctx.lineTo(bx+dx*length-dy*far,y+dy*length+dx*far);ctx.lineTo(bx-dy*near,y+dx*near);
      ctx.closePath();ctx.fill();
    }
    const cxm=(x0+x1)/2,glow=ctx.createRadialGradient(cxm,y,0,cxm,y,span*.7+20);
    glow.addColorStop(0,`rgba(255,255,255,${.9*shine})`);glow.addColorStop(.3,rgba(colors[0],.5*shine));glow.addColorStop(1,rgba(colors[0],0));
    ctx.fillStyle=glow;ctx.fillRect(x0-60,y-70,span+120,110);
    let spawn=dt*(30+90*progress)*(grip||opening?1:.4);
    if(pack3d.flyStart&&moteBurst!==pack3d.flyStart){moteBurst=pack3d.flyStart;spawn+=110;}
    for(let n=Math.floor(spawn)+(Math.random()<spawn%1?1:0);n>0;n--){
      const fast=!!pack3d.flyStart,a=-Math.PI/2+(Math.random()-.5)*(fast?2.2:1),v=(fast?260:70)+Math.random()*(fast?620:170);
      motes.push({x:x0+Math.random()*span,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:.5+Math.random()*.9,size:1.2+Math.random()*3.4,color:colors[Math.floor(Math.random()*colors.length)],star:Math.random()<.22});
    }
  }
  motes=motes.filter(m=>(m.age+=dt)<m.life);if(motes.length>(mobileRender?110:230))motes.splice(0,motes.length-(mobileRender?110:230));
  for(const m of motes){
    m.vx*=Math.exp(-1.6*dt);m.vy=m.vy*Math.exp(-1.6*dt)+60*dt;m.x+=m.vx*dt;m.y+=m.vy*dt;
    const t=m.age/m.life,alpha=t<.15?t/.15:1-(t-.15)/.85,r=m.size*(1.2-.5*t);
    ctx.globalAlpha=alpha;ctx.fillStyle=m.color;ctx.beginPath();
    if(m.star){const k=r*2.4;ctx.moveTo(m.x,m.y-k);ctx.quadraticCurveTo(m.x,m.y,m.x+k,m.y);ctx.quadraticCurveTo(m.x,m.y,m.x,m.y+k);ctx.quadraticCurveTo(m.x,m.y,m.x-k,m.y);ctx.quadraticCurveTo(m.x,m.y,m.x,m.y-k);}
    else ctx.arc(m.x,m.y,r,0,TAU);
    ctx.fill();
  }
  ctx.globalAlpha=1;
}
function packFrame(now){
  pack3d.raf=0;
  if(screen!=='home'||document.hidden)return;
  // While nobody touches the pack it only sways, so throttle idle frames (~25fps) to save battery and keep phones/laptops cool
  const idle=progress<=0&&!grip&&!motes.length&&!stage.classList.contains('opening')&&!stage.classList.contains('swapping');
  if(!idle||!pack3d.active)pack3d.active=now;
  if(idle&&now-(pack3d.drawn??0)<40){pack3d.raf=requestAnimationFrame(packFrame);return;}
  pack3d.drawn=now;
  if(pack3d.ok&&!stage.classList.contains('swapping'))drawPack3d(now);
  if(progress>0||motes.length||pack3d.mouthDirty){drawMouthLight(now);pack3d.mouthDirty=progress>0||motes.length>0;}
  if(!motion.matches||progress>0||motes.length||pack3d.face>.01&&pack3d.face<.99)pack3d.raf=requestAnimationFrame(packFrame);
}
function wakePack(){pack3d.active=performance.now();stage?.classList.remove('resting');if(!pack3d.raf)pack3d.raf=requestAnimationFrame(packFrame);}

// Flat pictures of a pack's front, for the tray and the market shelf.
const packThumbs=new Map();
function packThumb(key){
  if(!packThumbs.has(key)){const c=document.createElement('canvas');c.width=312;c.height=450;paintLabel(c,false,true,key);cachePut(packThumbs,key,c.toDataURL(),mobileRender?18:36);}
  return packThumbs.get(key);
}

/* Small packs (tray, market) use the same foil shader: one hidden WebGL canvas draws each of them in turn. */
const miniPack={ok:false,items:new Set(),tex:new Map(),raf:0,W:300,H:400};
function initMiniPack(){
  if(miniPack.tried)return miniPack.ok;miniPack.tried=true;
  try{
    const canvas=miniPack.canvas||document.createElement('canvas');canvas.width=miniPack.W;canvas.height=miniPack.H;
    const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true});
    if(!gl)return false;
    const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh;};
    const prog=gl.createProgram();gl.attachShader(prog,compile(gl.VERTEX_SHADER,PACK_VS));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,PACK_FS));
    gl.bindAttribLocation(prog,0,'aP');gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const NU=30,NV=48,verts=[];
    for(const side of [1,-1])for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV,v1=(j+1)/NV;verts.push(u0,v0,side,u1,v0,side,u1,v1,side,u0,v0,side,u1,v1,side,u0,v1,side);}
    miniPack.count=verts.length/3;
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
    miniPack.u={};for(const name of ['uM','uTear','uPass','uFly','uAspect','uKappa','uScale','uTime','uAlpha','uGlow','uTex','uTexB','uTexE','uSpin'])miniPack.u[name]=gl.getUniformLocation(prog,name);
    gl.uniform1i(miniPack.u.uTex,0);gl.uniform1i(miniPack.u.uTexB,1);gl.uniform1i(miniPack.u.uTexE,2);
    const earth=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,earth);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,paintEarth());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
    Object.assign(miniPack,{ok:true,gl,canvas});
    if(!canvas._recoverBound){canvas._recoverBound=true;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();miniPack.ok=false;miniPack.tex.clear();});
    canvas.addEventListener('webglcontextrestored',()=>{miniPack.tried=false;miniPack.ok=false;miniPack.tex.clear();if(initMiniPack()){for(const item of miniPack.items)if(item.fallback||!item.drawnAt)item.drawnAt=0;kickMini();}});}
    return true;
  }catch(error){miniPack.ok=false;return false;}
}
function miniTextures(key){
  if(miniPack.tex.has(key))return cacheGet(miniPack.tex,key);
  const gl=miniPack.gl,pair=[false,true].map(back=>{
    const c=document.createElement('canvas');c.width=c.height=512;paintLabelSquare(c,back,key);
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    return t;});
  cachePut(miniPack.tex,key,pair,mobileRender?8:16,old=>old.forEach(t=>gl.deleteTexture(t)));return pair;
}
function drawMini(item,now){
  const gl=miniPack.gl,u=miniPack.u,t=now/1000,ph=item.phase,still=motion.matches;
  const [front,back]=miniTextures(item.key);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,front);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,back);
  const lift=item.canvas.matches?.(':hover')?1:0;
  const yaw=still?0:.38*Math.sin(t*.8+ph),pitch=still?0:.08*Math.sin(t*.55+ph*1.7)-.05,roll=item.roll;
  const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);
  gl.viewport(0,0,miniPack.W,miniPack.H);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix3fv(u.uM,false,[cy*cz+sy*sx*sz,cx*sz,-sy*cz+cy*sx*sz,-cy*sz+sy*sx*cz,cx*cz,sy*sz+cy*sx*cz,sy*cx,-sx,cy*cx]);
  gl.uniform1f(u.uAspect,miniPack.W/miniPack.H);gl.uniform1f(u.uTear,0);gl.uniform1f(u.uKappa,.55);gl.uniform1f(u.uScale,1.32+lift*.05);gl.uniform1f(u.uTime,t+ph*3);
  gl.uniform3f(u.uGlow,0,0,0);gl.uniform1f(u.uPass,0);gl.uniform1f(u.uFly,0);gl.uniform1f(u.uAlpha,1);
  gl.uniform1f(u.uSpin,packSpin(item.key));
  gl.drawArrays(gl.TRIANGLES,0,miniPack.count);
  const c=item.canvas,ctx=item.ctx;
  if(c.width!==Math.round(c.clientWidth*2)){c.width=Math.round(c.clientWidth*2);c.height=Math.round(c.clientHeight*2);}
  ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(miniPack.canvas,0,0,c.width,c.height);
  // keep the finished picture, so the tray can be rebuilt without reading the GPU again
  const keep=document.createElement('canvas');keep.width=c.width;keep.height=c.height;keep.getContext('2d').drawImage(c,0,0);cachePut(miniCache,item.key+'|'+item.phase+'|'+c.width,keep,mobileRender?24:48);
}
// Small packs are rendered once each (a 3D render copied off the GPU every frame was what made phones hot);
// their gentle sway is a CSS animation on the finished picture. A pack is redrawn only when it first shows or changes size.
const miniSeen=new WeakMap(),miniWatch='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const e of entries)miniSeen.set(e.target,e.isIntersecting);kickMini();}):null;
const miniCache=new Map();
// Let touch/click processing run before optional thumbnail work. This is independent of the chest lock.
let miniInputUntil=0,miniInputTimer=0;
for(const event of ['touchstart','touchend','pointerdown','pointerup'])document.addEventListener(event,()=>{miniInputUntil=performance.now()+160;},{capture:true,passive:true});
function kickMini(){if(!miniPack.raf&&miniPack.items.size&&!document.hidden)miniPack.raf=requestAnimationFrame(miniLoop);}
function miniLoop(now){
  miniPack.raf=0;let left=false,rendered=0,more=false;
  for(const item of [...miniPack.items]){
    if(!item.canvas.isConnected){miniPack.items.delete(item);miniWatch?.unobserve(item.canvas);continue;}
    const c=item.canvas;
    // Hidden views are not measured, painted, or used to invalidate a previously drawn canvas.
    if(c.closest('[hidden]'))continue;
    if(miniSeen.get(c)===false){left=true;continue;}
    const w=Math.round(c.clientWidth*2);
    if(item.drawnAt===w&&w)continue;
    if(c.offsetParent===null||!w){left=true;continue;}
    if(performance.now()<miniInputUntil){clearTimeout(miniInputTimer);miniInputTimer=setTimeout(kickMini,Math.ceil(miniInputUntil-performance.now())+1);continue;}
    const kept=cacheGet(miniCache,item.key+'|'+item.phase+'|'+w);
    if(kept){if(c.width!==w){c.width=w;c.height=Math.round(c.clientHeight*2);}item.ctx.clearRect(0,0,c.width,c.height);item.ctx.drawImage(kept,0,0);item.fallback=false;}
    else if(rendered>=(mobileRender?1:2)){more=true;continue;}
    else{
      rendered++;if(!miniPack.tried)initMiniPack();
      if(miniPack.ok&&!miniPack.gl.isContextLost()){drawMini(item,(item.phase*1.3+.6)*1000);item.fallback=false;}
      else{const img=new Image(),key=item.key,h=Math.round(c.clientHeight*2);item.fallback=true;img.onload=()=>{if(c.isConnected&&item.key===key&&key===c.dataset.mini&&item.fallback){if(c.width!==w){c.width=w;c.height=h;}item.ctx.clearRect(0,0,c.width,c.height);item.ctx.drawImage(img,c.width*.10,c.height*.05,c.width*.8,c.height*.9);}};img.src=packThumb(key);}
    }
    item.drawnAt=w;
  }
  if(more)kickMini();
  if(left&&!miniWatch&&!document.hidden){clearTimeout(miniPack.retry);miniPack.retry=setTimeout(kickMini,400);} // IntersectionObserver wakes visible items
}
document.addEventListener('visibilitychange',kickMini);
addEventListener('resize',kickMini);
function unmountMiniPack(canvas){
  if(!canvas)return;
  for(const item of miniPack.items)if(item.canvas===canvas){miniPack.items.delete(item);miniWatch?.unobserve(canvas);break;}
}
function mountMiniPack(canvas,key,phase=0,roll=0){
  miniPack.items.add({canvas,ctx:canvas.getContext('2d'),key,phase,roll});miniWatch?.observe(canvas);
  canvas.classList.add('mini-sway');canvas.style.setProperty('--ph',(-phase*1.7%5).toFixed(2)+'s');
  if(!miniPack.raf)miniPack.raf=requestAnimationFrame(miniLoop);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&miniPack.items.size&&!miniPack.raf)miniPack.raf=requestAnimationFrame(miniLoop);});

/* Pack swap: both packs stay real 3D the whole way. Each flies on its own full-screen layer with the same shader,
   starting from exactly the pose it had and ending on exactly the pose it will have, so the hand-off is invisible. */
const swap3d={layers:null,busy:false};
function swapLayer(forChest=false){
  const canvas=document.createElement('canvas');canvas.className='swap-layer';canvas.hidden=true;document.body.appendChild(canvas);
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl){canvas.remove();return null;}
  try{
  const compile=(type,src)=>{const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));return sh;};
  const prog=gl.createProgram();gl.attachShader(prog,compile(gl.VERTEX_SHADER,PACK_VS));gl.attachShader(prog,compile(gl.FRAGMENT_SHADER,PACK_FS));
  gl.bindAttribLocation(prog,0,'aP');gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const NU=44,NV=72,verts=[];
  for(const side of [1,-1])for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const u0=i/NU,u1=(i+1)/NU,v0=j/NV,v1=(j+1)/NV;verts.push(u0,v0,side,u1,v0,side,u1,v1,side,u0,v0,side,u1,v1,side,u0,v1,side);}
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);
  const u={};for(const name of ['uM','uTear','uPass','uFly','uAspect','uKappa','uScale','uTime','uAlpha','uGlow','uTex','uTexB','uTexE','uSpin'])u[name]=gl.getUniformLocation(prog,name);
  gl.uniform1i(u.uTex,0);gl.uniform1i(u.uTexB,1);gl.uniform1i(u.uTexE,2);
  const tex=[gl.createTexture(),gl.createTexture()],earth=gl.createTexture();
  gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,earth);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,paintEarth());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();if(forChest){cancelChestFlights();canvas.remove();chestFx.layer=null;}else{const old=swap3d.layers;if(!Array.isArray(old)||!old.some(L=>L.canvas===canvas))return;swap3d.finish?.();swap3d.layers=null;for(const L of old)L.canvas.remove();}});
  return {canvas,gl,u,tex,key:null};
  }catch(error){canvas.remove();gl.getExtension('WEBGL_lose_context')?.loseContext();throw error;}
}
function initSwap3d(){
  if(swap3d.layers===null){let a=null,b=null;try{a=swapLayer();b=a&&swapLayer();swap3d.layers=a&&b?[a,b]:false;}catch(e){swap3d.layers=false;}if(!swap3d.layers){a?.canvas.remove();b?.canvas.remove();}}
  return swap3d.layers||null;
}
function swapLayerKey(layer,key){
  if(layer.key===key)return;
  const gl=layer.gl,pair=packLabelPair(key);
  pair.forEach((c,i)=>{gl.activeTexture(gl.TEXTURE0+i);uploadPackTexture(gl,layer.tex[i],c);});
  layer.key=key;
}
// Poses, matching drawPack3d (big) and drawMini (tray) exactly.
const bigPose=t=>({yaw:.44*Math.sin(t*.85),pitch:.09*Math.sin(t*.6+1)-.05,roll:-.07,scale:1,time:t});
const miniPose=(t,mini,lift)=>({yaw:.38*Math.sin(t*.8+mini.phase),pitch:.08*Math.sin(t*.55+mini.phase*1.7)-.05,roll:mini.roll,scale:1.32+lift*.05,time:t+mini.phase*3});
function drawSwapLayer(layer,rect,aspect,pose,key){
  const {gl,u,canvas}=layer,dpr=canvas.width/innerWidth;
  const {yaw,pitch,roll}=pose,cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.viewport(Math.round(rect.x*dpr),Math.round(canvas.height-(rect.y+rect.h)*dpr),Math.max(1,Math.round(rect.w*dpr)),Math.max(1,Math.round(rect.h*dpr)));
  gl.uniformMatrix3fv(u.uM,false,[cy*cz+sy*sx*sz,cx*sz,-sy*cz+cy*sx*sz,-cy*sz+sy*sx*cz,cx*cz,sy*sz+cy*sx*cz,sy*cx,-sx,cy*cx]);
  gl.uniform1f(u.uAspect,aspect);gl.uniform1f(u.uTear,0);gl.uniform1f(u.uKappa,.55);gl.uniform1f(u.uScale,pose.scale);gl.uniform1f(u.uTime,pose.time);
  gl.uniform3f(u.uGlow,0,0,0);gl.uniform1f(u.uPass,0);gl.uniform1f(u.uFly,0);gl.uniform1f(u.uAlpha,1);
  gl.uniform1f(u.uSpin,packSpin(key));
  gl.drawArrays(gl.TRIANGLES,0,6*44*72*2);
}
const SWAP_SHADOW_BIG=[0,16,14,.24,'58,42,26'],SWAP_SHADOW_TRAY=[0,6,5,.33,'42,26,58'];
function swapShadow(k){
  const a=SWAP_SHADOW_BIG,b=SWAP_SHADOW_TRAY,l=i=>a[i]+(b[i]-a[i])*k,rgb=a[4].split(',').map((v,i)=>Math.round(+v+(+b[4].split(',')[i]-v)*k));
  return `drop-shadow(0 ${l(1).toFixed(1)}px ${l(2).toFixed(1)}px rgba(${rgb},${l(3).toFixed(3)}))`;
}
/* outKey leaves the big spot for trayCanvas; inKey leaves trayRect for the big spot. bigCanvas is #pack3d. */
function runPackSwap({outKey,inKey,bigCanvas,trayCanvas,trayRect,fromMini,toMini,onStart,onEnd}){
  const layers=initSwap3d();if(!layers)return false;
  const [outL,inL]=layers;
  swap3d.busy=true;
  const finish=()=>{if(!swap3d.busy)return;swap3d.busy=false;swap3d.finish=null;for(const L of layers){L.canvas.hidden=true;L.canvas.style.filter='';L.canvas.width=L.canvas.height=1;}onEnd();};
  swap3d.finish=finish;
  try{swapLayerKey(outL,outKey);swapLayerKey(inL,inKey);}catch(e){finish();return false;}
  const dpr=Math.min(2,devicePixelRatio||1);
  for(const L of layers){const w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);if(L.canvas.width!==w||L.canvas.height!==h){L.canvas.width=w;L.canvas.height=h;}}
  const start=performance.now(),total=swap3d.total||760;
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  const box=r=>({x:r.x,y:r.y,w:r.width,h:r.height});
  const lerpRect=(a,b,e,side)=>{const x=a.x+(b.x-a.x)*e,y=a.y+(b.y-a.y)*e,w=a.w+(b.w-a.w)*e,h=a.h+(b.h-a.h)*e,arc=Math.sin(Math.PI*e)*side;return {x:x+arc,y,w,h};};
  const lerpPose=(a,b,e,turn)=>({yaw:a.yaw+(b.yaw-a.yaw)*e+turn*Math.PI*2*e,pitch:a.pitch+(b.pitch-a.pitch)*e,roll:a.roll+(b.roll-a.roll)*e,scale:a.scale+(b.scale-a.scale)*e,time:a.time+(b.time-a.time)*e});
  let started=false;
  const frame=now=>{
    if(swap3d.finish!==finish)return;
    if(screen!=='home'||document.hidden||layers.some(L=>L.gl.isContextLost())){finish();return;}
    try{
    const T=swap3d.forceT??Math.min(1,(performance.now()-start)/total),e=ease(T),t=now/1000;
    const big=box(bigCanvas.getBoundingClientRect()),bigAspect=big.w/big.h,tray=box(trayCanvas.getBoundingClientRect()),lift=trayCanvas.matches(':hover')?1:0;
    const side=Math.min(90,innerWidth*.18);
    // outgoing: big -> tray
    drawSwapLayer(outL,lerpRect(big,tray,e,-side),bigAspect+(.75-bigAspect)*e,lerpPose(bigPose(t),miniPose(t,toMini,lift),e,-1),outKey);
    outL.canvas.style.filter=swapShadow(e);
    // incoming: tray slot -> big
    drawSwapLayer(inL,lerpRect(box(trayRect),big,e,side),.75+(bigAspect-.75)*e,lerpPose(miniPose(t,fromMini,0),bigPose(t),e,1),inKey);
    inL.canvas.style.filter=swapShadow(1-e);
    if(!started){started=true;for(const L of layers)L.canvas.hidden=false;onStart();}
    if(T<1){requestAnimationFrame(frame);return;}
    // the real packs take over on this same frame
    finish();
    }catch(e){console.warn('Pack swap interrupted',e);finish();}
  };
  requestAnimationFrame(frame);
  return true;
}

/* ---------- where and when: every card names a present-day country and that country's own period, like 「中国 · 唐代」 ---------- */
// code: [name, timeline key, (later name, from year)]
// each place: [code, weight, from year, to year, name culture]; the culture of the person's name settles it where it can
// famous people from these places share a timeline (their own country name is kept)
function nationOf(identity){
  const key=identity.id;if(nationCache.has(key))return nationCache.get(key);
  let code=null;
  if(identity.historical)code=identity.historical.country||null;
  else{
    const list=(PLACE_NATIONS[identity.place]??[]).filter(([,,from,to])=>(from===undefined||identity.birth>=from)&&(to===undefined||identity.birth<to));
    const byName=list.find(entry=>entry[4]&&entry[4]===identity.profile);
    if(byName)code=byName[0];
    else{const pool=list.filter(entry=>!entry[4]),total=pool.reduce((s,e)=>s+e[1],0);let x=randomFor(identity.id,0x7a11e5)()*total;for(const e of pool){if((x-=e[1])<0){code=e[0];break;}}code??=pool[0]?.[0]??null;}
  }
  nationCache.set(key,code);return code;
}
// the label pair shown on a card: [country, period]
function originOf(identity){
  if(identity.historical?.qid==='Q9312')return ['哥尼斯堡','普鲁士王国'];
  const code=nationOf(identity),year=identity.birth;
  if(!code)return [identity.place,year<-3000?PREHISTORY(year):'史前时期'];
  const nation=NATIONS[code],[name,tl,later,from]=nation??[identity.place,NATION_ALIAS[code]??code],rows=NATION_TL[tl];
  if(!rows)return [name,''];
  const entry=rows.findLast(([start])=>year>=start);
  return [later&&year>=from?later:name,entry?entry[1]:year<-3000?PREHISTORY(year):'史前时期'];
}

function centuryLabel(year){
  if(year<=-9999)return '史前时期';
  return ''; // a bare century or millennium only repeats the birth year
}
function eraFor(person){const period=originOf(person)[1];return period||oldEraFor(person);}
function oldEraFor(person){
  const country=person.historical?.country;
  const timeline=country?TIMELINE_BY_COUNTRY[country]:
    person.profile.startsWith('china')?'china':TIMELINE_BY_PLACE[person.place];
  const rows=LOCAL_TIMELINES[timeline];
  const entry=rows?.findLast(([start])=>person.birth>=(start<0?start+1:start));
  return entry?.[1]??centuryLabel(person.birth);
}

// Population: HYDE 3.3 (2023), Gapminder Population v7, and UN WPP 2024, via Our World in Data.
// https://ourworldindata.org/population-sources
// https://ourworldindata.org/grapher/number-of-births-per-year
// Before 1950, period birth mass is allocated by estimated population share; from 1950, by annual live births.
// Before 10,000 BCE the game retains its migration model. Birthplaces are represented by broad geographic groups.

function birthGroup(person){
  if(person.region==='东亚')return person.profile.startsWith('china')?3:4;
  return BIRTH_GROUPS.indexOf(person.region);
}
function acceptsBirthDate(person,group,rng=Math.random){
  return rng()<BIRTH_GEOGRAPHY_ACCEPT[person.birthPeriod][group];
}
function rollBirthGroup(rng=Math.random){
  return weighted(BIRTH_GROUP_WEIGHTS,rng);
}

function packTiers(key){
  const kind=packKind(key);
  return kind.famous?[...kind.famous.regularTiers,4].map(tier=>RARITIES[tier].key):
    kind.weights.flatMap((weight,tier)=>weight?[RARITIES[tier].key]:[]);
}
function rollCardTier(weights=BASE_CARD_WEIGHTS,rng=Math.random){
  return weighted(weights.map((weight,tier)=>[weight,tier]),rng);
}
function inverseRankMultiplier(value){
  let coefficient=0n,nextCoefficient=1n,divisor=TOTAL_BIG,nextDivisor=value;
  while(nextDivisor){
    const quotient=divisor/nextDivisor;
    [divisor,nextDivisor]=[nextDivisor,divisor-quotient*nextDivisor];
    [coefficient,nextCoefficient]=[nextCoefficient,coefficient-quotient*nextCoefficient];
  }
  return (coefficient+TOTAL_BIG)%TOTAL_BIG;
}
function famousPackPool(tiers,groups){
  const people=new Map();
  for(const tier of tiers)for(const [,{identity,start,span}] of HISTORICAL_TIERS[tier]){
    if(retiredHistoricalIds.has(identity.id)||groups&&!groups.includes(birthGroup(identity)))continue;
    if(!people.has(identity.id))people.set(identity.id,{identity,ages:[],months:0});
    const entry=people.get(identity.id);
    entry.ages.push({start,span,tier});entry.months+=span;
  }
  return [...people.values()];
}
function boostedFamousStages(pool){
  const stages=[],weights=[0,0,0,0,0];
  for(const {identity,ages,months} of pool){
    for(const {start,span,tier} of ages){
      const weight=span/months;
      weights[tier]+=weight;
      stages.push([weight,{identity,start,span,tier}]);
    }
  }
  const boosted=boostRarityWeights(weights,true);
  return stages.map(([weight,stage])=>[weight*boosted[stage.tier]/weights[stage.tier],stage]);
}
function drawFamousPack(kind,rng=Math.random,boosted=false){
  if(!FAMOUS_PACK_POOLS.has(kind)){
    FAMOUS_PACK_POOLS.set(kind,{
      ur:famousPackPool([4],kind.groups),
      regular:famousPackPool(kind.famous.regularTiers,kind.groups),
    });
  }
  const pools=FAMOUS_PACK_POOLS.get(kind);
  const rolledUR=rng()<kind.famous.urChance;
  if(boosted&&!rolledUR&&kind.famous.regularTiers.includes(1)){
    pools.boostedRegular??=boostedFamousStages(pools.regular);
    const {identity,start,span}=weighted(pools.boostedRegular,rng);
    return snapshot(identity,start+Math.floor(rng()*span));
  }
  const pool=rolledUR?pools.ur:pools.regular;
  // Choose a person first, then an age from that person's eligible age ranges.
  const {identity,ages,months}=pool[Math.floor(rng()*pool.length)];
  let offset=Math.floor(rng()*months);
  const stage=ages.find(({span})=>{
    if(offset<span)return true;
    offset-=span;return false;
  });
  return snapshot(identity,stage.start+offset);
}
function historicalStage(identity,age){
  let start=0;
  for(const boundary of historicalAgeBoundaries(identity))if(boundary<=age)start=boundary;
  return identity.id+':'+start;
}
// Collection rules: the exact same person at the exact same age counts as a duplicate.
// The same person at a different age is a different card and can be collected again.
function ownedHistoricalStages(keys){
  return new Set(Array.isArray(keys)?keys.filter(validKey):[]);
}
function drawNamedCandidate(tier,weights,owned=new Set(),groups=null){
  if(!weights[tier]||!HISTORICAL_TIER_MASS[tier])return null;
  const totalWeight=weights.reduce((sum,weight)=>sum+weight,0);
  // Adjust the conditional chance so each historical ID keeps its absolute ticket weight.
  const chance=HISTORICAL_TIER_MASS[tier]*(HISTORICAL_BONUS+1)*totalWeight/((DRAW_WEIGHT-retiredHistoricalIds.size)*weights[tier]);
  // A UR draw is famous in proportion to how many of all UR people are famous.
  // Famous people of lesser merit turn up in the lower rarities too: 5% of SSR, 0.2% of SR, 0.002% of R.
  if(Math.random()>=(tier<4?[0,.00002,.002,.05][tier]:Math.min(1,FAMOUS_UR_SHARE*10)))return null;
  const pool=HISTORICAL_TIERS[tier].filter(([,entry])=>!groups||groups.includes(birthGroup(entry.identity)));
  if(!pool.length)return null;
  for(let n=0;n<60;n++){
    const {identity,start,span}=weighted(pool,Math.random);
    const person=snapshot(identity,start+Math.floor(Math.random()*span));
    if(!owned.has(personKey(person)))return person;
  }
  return null;
}
function drawTierId(tier){
  if(tier<2||Math.random()<.18)return 1+Math.floor(Math.random()*TOTAL);
  const longLife=LONGEVITY_IDS[tier];
  if(longLife.length&&Math.random()<.17)return pick(longLife,Math.random);
  const source=pick(Math.random()<.64?INNATE_RANK_SOURCES:RANK_SOURCES,Math.random);
  const minimum=RARITIES[tier+1]?.threshold??0;
  const rank=minimum+1+Math.floor(Math.random()*(RARITIES[tier].threshold-minimum));
  const rankIndex=(BigInt(rank-1)-source.offset+TOTAL_BIG)%TOTAL_BIG;
  return Number(rankIndex*source.inverse%TOTAL_BIG)+1;
}
// SR and above come from the gifted blocks: hundreds of thousands of SSR, tens of millions of SR, each a fixed person.
function drawGifted(tier,group,owned){
  const block=GIFT_BLOCKS.find(([t])=>t===tier);if(!block)return null;
  const id=giftId(giftSlotAt(tier,Math.random()));
  const identity=identityOf(id);
  if(identity.historical||group!==undefined&&(birthGroup(identity)!==group||!acceptsBirthDate(identity,group)))return null;
  for(let n=0;n<10;n++){
    const p=drawSnapshot(identity);
    if(p.tier===tier&&!owned?.has(personKey(p)))return p;
  }
  for(const f of [.3,.5,.7,.9]){
    const p=snapshot(identity,Math.floor(identity.maxAge*f));
    if(p.tier===tier&&!owned?.has(personKey(p)))return p;
  }
  return null;
}
function drawTierCandidate(tier,group,owned){
  if(tier>=2||tier===1&&group!==undefined&&Math.random()<.7)return drawGifted(tier,group,owned);
  const id=drawTierId(tier);
  if(retiredHistoricalIds.has(id))return null;
  const identity=identityOf(id);
  if(group!==undefined&&(identity.historical||birthGroup(identity)!==group||!acceptsBirthDate(identity,group)))return null;
  const person=drawSnapshot(identity);
  return owned?.has(personKey(person))?null:person;
}

// Weighted simulated population score frequencies, excluding named records.
const SCORE_HISTOGRAM=[0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01,0.01003,0,0.001733,0.001461,0.001221,0.001031,0.0008497,0.0007033,0.0005773,0.00049,0.0003823,0.0003257,0.000263,0.0001973,0.0001637,0.0001287,9.5e-05,8.567e-05,6.833e-05,4.833e-05,3.033e-05,2.867e-05,2.467e-05,1.333e-05,1.2e-05,8.667e-06,5.333e-06,6.333e-06,3.667e-06,3e-06,2e-06,1.667e-06,6.667e-07,6.667e-07,1e-06,1e-06,1e-06,3.333e-07,1e-06,3.333e-07,3.333e-07];

const ORDINARY_POPULATION=TOTAL-HISTORICAL_FAME_ORDER.length;
const HISTORICAL_LIFETIMES=HISTORICAL_ROWS.flatMap(row=>row[7]===null?[]:[Math.max(1,row[7]-row[4])]);
const HISTORICAL_SCORE_HISTOGRAM=[];
for(const [weight,{score}] of HISTORICAL_TIERS.flat()){
  HISTORICAL_SCORE_HISTOGRAM[score]=(HISTORICAL_SCORE_HISTOGRAM[score]??0)+weight;
}

function scorePlacement(score){
  let above=0,below=0,tied=0;
  const length=Math.max(SCORE_HISTOGRAM.length,HISTORICAL_SCORE_HISTOGRAM.length);
  for(let i=0;i<length;i++){
    const people=(SCORE_HISTOGRAM[i]??0)*ORDINARY_POPULATION+(HISTORICAL_SCORE_HISTOGRAM[i]??0);
    if(i>score)above+=people;
    else if(i<score)below+=people;
    else tied=people;
  }
  return {above,below,tied,total:TOTAL};
}

// Distribution of the sum of the twelve uniform draws in the lifespan model.
function uniformSumCdf(x){
  if(x<=0)return 0;
  if(x>=12)return 1;
  if(x>6)return 1-uniformSumCdf(12-x);
  let sum=0;
  for(let k=0;k<=Math.floor(x);k++)sum+=UNIFORM_12_COEFFICIENTS[k]*(x-k)**12;
  return clamp(sum/479001600,0,1);
}
function lifespanPlacement(months){
  const longer=lifespanSurvival(months);
  const asLong=lifespanSurvival(months-1);
  let above=longer*ORDINARY_POPULATION;
  let below=(1-asLong)*ORDINARY_POPULATION;
  let tied=(asLong-longer)*ORDINARY_POPULATION;
  for(const life of HISTORICAL_LIFETIMES){
    if(life>months)above++;
    else if(life<months)below++;
    else tied++;
  }
  return {above,below:TOTAL-above-tied,tied,total:TOTAL};
}

// Verified fallback snapshots grouped by tier, birthplace, and drama requirement.

// At least one card of drama 6+ every 3-6 packs, and one of 9+ every 9-12 packs.
function nameDrama(person){
  if(person.historical)return 0;
  const full=normalizeName(person.name);
  if(famousNames.has(full))return 3;
  const parts=person.name.split('·');
  if(new Set(parts).size<parts.length)return 3;
  if(/(.{2,})\1/u.test(full))return 2;
  if(parts.length>1&&parts.some(part=>vividBynames.has(part)))return 1;
  return 0;
}
function serialDrama(id){
  const digits=String(id);
  let score=0;
  for(const match of digits.matchAll(/(\d)\1{3,}/g))score=Math.max(score,Math.min(3,match[0].length-3));
  for(let i=0;i<digits.length-3;i++){
    for(let length=4;length<=7&&i+length<=digits.length;length++){
      const run=digits.slice(i,i+length);
      if('0123456789'.includes(run)||'9876543210'.includes(run))score=Math.max(score,Math.min(3,length-3));
      if(length>=5&&run===[...run].reverse().join(''))score=Math.max(score,length>=7?2:1);
    }
  }
  if(/(\d{2})\1\1\1|(\d{3})\2\2|123321|314159|5201314/.test(digits))score=Math.max(score,3);
  else if(/(\d{2})\1\1|(\d{3})\2|12121|89898|24680|13579|8888|6666/.test(digits))score=Math.max(score,2);
  else if(/(\d{2})\1|1314|520520|250250|6767/.test(digits))score=Math.max(score,1);
  return score;
}
function wishDrama(person){
  const [body,intellect,happiness,fame]=person.attributes.map(item=>item.score);
  const {remaining,life,wishKind,age}=person;
  if(!wishKind)return 0;
  const future=['longLife','familyLives','stayTogether','seeFuture','returnHome','growUp'].includes(wishKind);
  if(remaining!==null){
    if(remaining<=12&&future)return remaining<=1?9:remaining<=3?8:5;
    if(remaining<=36&&['longLife','growUp','stayTogether'].includes(wishKind))return 3;
    if(remaining<=6&&['heal','care'].includes(wishKind))return body<=20?5:3;
    if(remaining<=6&&['money','recognition'].includes(wishKind))return 3;
    if(life>=1128&&age>=1080&&wishKind==='longLife')return 2;
  }
  if(wishKind==='quiet'&&fame>=95)return fame>=119?4:3;
  if(wishKind==='strength'&&body<=12)return body<=4?3:2;
  if(wishKind==='recognition'&&fame<=12&&intellect>=80)return 3;
  if(wishKind==='learn'&&intellect<=9)return 2;
  if(wishKind==='food'&&happiness<=20)return 1;
  return 0;
}
function talentDrama(person){
  if(person.historical)return 0;
  let score=0;
  for(const tag of person.tags)if(tag.early)score=Math.max(score,Math.min(6,3+tag.tier));
  const talent=careerTalent(person.tags,person.year,person.age);
  if(talent&&!talent.fits.test(person.role))score=Math.max(score,Math.min(6,2+talent.tag.tier));
  return score;
}
function dramaScore(person){
  const [body,intellect,happiness,fame,looks,luck]=person.attributes.map(attribute=>attribute.score);
  const high=Math.max(body,intellect,happiness,fame,looks,luck),low=Math.min(body,intellect,happiness,fame,looks,luck);
  const {life,remaining,age,wishKind,tags}=person;
  let score=nameDrama(person)+serialDrama(person.id)+wishDrama(person)+talentDrama(person);
  if(high>=99&&low<=4)score+=3;
  else if(high>=95&&low<=8)score+=2;
  else if(high>=88&&low<=14||happiness>=78&&body<=28||intellect>=84&&fame<=22)score+=1;
  else if(looks>=93&&luck<=10||luck>=96&&happiness<=8)score+=1;

  if(life!==null){
    if(life<=24&&age<12&&tags.length>=2){
      score+=3+Math.min(2,tags.length-2);
    }
    if(happiness>=99&&remaining<=12){
      score+=remaining<=3?(age<360?5:4):3;
    }
    if(life>=984&&body<=38)score+=body<=10?3:body<=23?2:1;
    if(life>=72&&life<=360&&body>=70)score+=body>=91?2:1;
    if(remaining<=3&&age>=72)score++;
  }
  if(happiness<=26&&['stayTogether','familyLives','returnHome','quiet','play'].includes(wishKind))score++;
  if(age>=768&&happiness>=78)score+=1;
  return Math.min(score,10);
}
function dramaRoll(low,high){
  return low+Math.floor(Math.random()*(high-low+1));
}
function dramaState(raw){
  const left=DRAMA_WINDOWS.map((window,i)=>{
    const value=raw?.left?.[i];
    return Number.isInteger(value)&&value>0&&value<=window.maximum?value:dramaRoll(window.minimum,window.maximum);
  });
  const targets=DRAMA_WINDOWS.map(({low,high},i)=>{
    const value=raw?.targets?.[i];
    return Number.isInteger(value)&&value>=low&&value<=high?value:dramaRoll(low,high);
  });
  return {left,targets,queue:validDramaQueue(raw?.queue)};
}
function validDramaQueue(keys){
  return Array.isArray(keys)?keys.filter(key=>validKey(key)&&historicalById.has(Number(key.split(':')[0]))):[];
}
function requiredDrama(state){
  return Math.max(0,...state.targets.map((target,i)=>state.left[i]===1?target:0));
}
function drawDramaticPack(state,seenWishes,weights=BASE_CARD_WEIGHTS,recentNames=new Set(),owned=new Set(),groups=null,keepUR=false){
  if(!weights.some(w=>w>0))weights=[1,0,0,0,0];
  const tier=rollCardTier(weights);
  const minimum=requiredDrama(state);
  const group=groups?weighted(BIRTH_GROUP_WEIGHTS.filter(([,g])=>groups.includes(g)),Math.random):rollBirthGroup();
  const named=drawNamedCandidate(tier,weights,owned,groups);
  const queue=state.queue.slice();
  if(named)queue.push(personKey(named));
  for(const [i,key] of queue.entries()){
    const person=loadPerson(key);
    if(person.tier!==tier||owned.has(personKey(person))||groups&&!groups.includes(birthGroup(person)))continue;
    if(dramaScore(person)<minimum){
      const nearEnd=snapshot(person,person.maxAge);
      if(nearEnd.tier!==tier||dramaScore(nearEnd)<minimum)continue;
      queue.splice(i,1);
      return {person:nearEnd,queue};
    }
    queue.splice(i,1);
    return {person,queue};
  }
  if(named&&tier===4){queue.splice(queue.indexOf(personKey(named)),1);return {person:named,queue};}
  const seen=new Set(seenWishes.slice(-RECENT_WISH_LIMIT));
  const preferred=minimum||(Math.random()<.48?2:0);
  // candidates from another birthplace are rejected cheaply, so a small region gets many more of them
  for(let i=0,tried=0;i<8000&&tried<480;i++){
    const person=drawTierCandidate(tier,group,owned);
    if(person)tried++;
    if(!person||person.tier!==tier||recentNames.has(person.name)||owned.has(personKey(person)))continue;
    if(dramaScore(person)<preferred){
      if(preferred<6||person.life===null)continue;
      const late=snapshot(person,person.maxAge);
      if(late.tier!==tier||dramaScore(late)<preferred)continue;
      return {person:availableWish(late,seen),queue};
    }
    return {person:availableWish(person,seen),queue};
  }
  const fresh=list=>list.filter(key=>!owned.has(key));
  let reserve=fresh(REGIONAL_RESERVES[tier][group][reserveLevel(preferred)]);
  if(!reserve.length)reserve=REGIONAL_RESERVES[tier][group].map(fresh).find(list=>list.length)??[];
  // Thin pools: any allowed birthplace, then any famous person of the tier, then the tier below.
  if(!reserve.length)reserve=fresh(REGIONAL_RESERVES[tier].flatMap((lists,g)=>!groups||groups.includes(g)?lists.flat():[]));
  if(!reserve.length&&HISTORICAL_TIERS[tier].length){
    const pool=HISTORICAL_TIERS[tier].filter(([,e])=>!groups||groups.includes(birthGroup(e.identity)));
    if(pool.length){
      for(let n=0;n<80;n++){
        const {identity,start,span}=weighted(pool,Math.random);
        const person=snapshot(identity,start+Math.floor(Math.random()*span));
        if(!owned.has(personKey(person)))return {person,queue};
      }
    }
  }
  if(!reserve.length){
    if(tier===4&&keepUR)return {person:drawPityUR(owned,groups),queue};
    return drawDramaticPack(state,seenWishes,weights.map((w,i)=>i<tier?w:0),recentNames,owned,groups);
  }
  if(minimum>0){ // rare tiers have few people: look through every allowed birthplace, also near the end of each life
    const pool=fresh(REGIONAL_RESERVES[tier].flatMap((lists,g)=>!groups||groups.includes(g)?lists.flat():[]));
    const offset=Math.floor(Math.random()*pool.length);
    for(let n=0;n<Math.min(pool.length,240);n++){
      const p=loadPerson(pool[(offset+n)%pool.length]);
      if(recentNames.has(p.name))continue;
      if(dramaScore(p)>=minimum)return {person:availableWish(p,seen),queue};
      if(p.life!==null){const late=snapshot(p,p.maxAge);if(late.tier===tier&&dramaScore(late)>=minimum&&!owned.has(personKey(late)))return {person:availableWish(late,seen),queue};}
    }
    // A small region may hold no such card at this tier; the promised drama comes first, from the tier below.
    if(tier>1&&!(tier===4&&keepUR))return drawDramaticPack(state,seenWishes,weights.map((w,i)=>i<tier?w:0),recentNames,owned,groups);
  }
  const start=Math.floor(Math.random()*reserve.length);
  const first=loadPerson(reserve[start]);
  if(!recentNames.has(first.name))return {person:availableWish(first,seen),queue};
  for(let i=1;i<reserve.length;i++){
    const person=loadPerson(reserve[(start+i)%reserve.length]);
    if(!recentNames.has(person.name))return {person:availableWish(person,seen),queue};
  }
  return {person:availableWish(first,seen),queue};
}
function advanceDrama(state,person,queue){
  const score=dramaScore(person);
  const completed=state.left.map((left,i)=>score>=(left===1?state.targets[i]:DRAMA_WINDOWS[i].low));
  const left=DRAMA_WINDOWS.map((window,i)=>completed[i]?dramaRoll(window.minimum,window.maximum):Math.max(1,state.left[i]-1));
  const targets=DRAMA_WINDOWS.map(({low,high},i)=>completed[i]?dramaRoll(low,high):state.targets[i]);
  return {left,targets,queue};
}

const STORE='human-archive-pixel-2';
let storageIssue=false;
function validPackKey(key){
  if(typeof key!=='string')return false;
  const [kind,cards,extra]=key.split(':');
  if(!Object.hasOwn(PACK_KINDS,kind))return false;
  return PACK_KINDS[kind].famous?cards==='1'&&extra===undefined:
    [1,3,5,10].includes(Number(cards));
}
function validPack(keys){
  return Array.isArray(keys)&&[1,5].includes(keys.length)&&keys.every(validKey);
}
// a pity that was never saved belongs to a player who started before it existed: off
function readUrPity(value,keys,gifted){
  if(value===-1||Number.isInteger(value)&&value>=0&&value<=500)return value;
  const gifts=new Set(gifted);
  return keys.some(key=>!gifts.has(key)&&loadPerson(key).tier===4)?-1:0;
}
let unreadableSave=false;
function recentLevelGains(levels,now){
  return Array.isArray(levels)?levels.filter(event=>Number.isSafeInteger(event?.at)&&event.at>now-LEVEL_WINDOW&&event.at<=now&&Number.isSafeInteger(event.count)&&event.count>0).slice(-STREAK_LEVELS):[];
}
function readBuffs(raw,now=Date.now()){
  const {source,until}=raw?.aura??{};
  const aura=(source==='draw'||source==='gift')&&Number.isSafeInteger(until)&&until>now&&until<=now+AURA_READ_LIMIT[source]?{source,until}:null;
  const deadline=raw?.streakUntil;
  const streakUntil=Number.isSafeInteger(deadline)&&deadline>now&&deadline<=now+STREAK_TIME?deadline:0;
  return {aura,streakUntil,levels:recentLevelGains(raw?.levels,now)};
}
function load(){
  try{
    const stored=localStorage.getItem(STORE);
    const next=stored===null?freshSave():normalizeGameSave(JSON.parse(stored));
    unreadableSave=false;
    return next;
  }catch{
    unreadableSave=true;
    storageIssue=true;
    return freshSave();
  }
}
function freshSave(){
  return {keys:[],favorites:[],pending:null,draws:0,sound:true,guideSeen:false,wishHistory:[],cardWishes:{},drama:dramaState(),packs:{'base:1':BASE_START},baseLimited:true,chests:0,pity:{off:false,boost:0},pitySR:{off:false,boost:0},urPity:0,currentPack:'base:1',market:null,gifted:[],pastLives:{},nameOverrides:{},freeUsed:[],giftDay:null,trophy:null,level:{lv:1,charge:0},parked:{},buffs:readBuffs()};
}
function readMarket(rm){
  const str=v=>typeof v==='string'?v.slice(0,24):'';
  return rm&&Array.isArray(rm.offers)&&rm.offers.length===6&&rm.offers.every(validPackKey)?{slot:str(rm.slot),offers:rm.offers.slice(),claimed:Array.isArray(rm.claimed)?rm.claimed.filter(i=>Number.isInteger(i)&&i>=0&&i<6):[],goldClaimLevel:readGoldClaimLevel(rm),baseAt:Number.isFinite(rm.baseAt)?rm.baseAt:0}:null;
}
function migrateDrawPending(raw,packs=raw.packs??{}){
  const validDrawKey=key=>{
    if(!validKey(key))return false;
    const [id,age]=key.split(':').map(Number);
    return age<=identityOf(id).maxAge;
  };
  const read=(preDraw,key)=>{
    if(!validPackKey(key)||key!==key.split(':')[0]+':'+packCards(key)||!Number.isSafeInteger(packs[key])||packs[key]<1||
      !validPack(preDraw?.cards)||!preDraw.cards.every(validDrawKey)||(preDraw.pack!=null&&preDraw.pack!==key))return null;
    const count=packCards(key);
    let rest=preDraw.rest;
    // Earlier five-card saves kept all keys in cards and did not have rest.
    if(rest===undefined&&preDraw.cards.length===5&&count===5){
      rest=preDraw.cards.slice(1).map(key=>({key,tier:loadPerson(key).tier,queue:[]}));
    }else if(preDraw.cards.length!==1)return null;
    if(rest===undefined&&count===1)rest=[];
    if(!Array.isArray(rest)||rest.length!==count-1||!rest.every(card=>card&&validDrawKey(card.key)&&Number.isInteger(card.tier)))return null;
    return {...preDraw,pack:key,cards:[preDraw.cards[0]],rest};
  };
  const pending=read(raw.pending,raw.pending?.pack??'base:1');
  const parked=Object.fromEntries(Object.entries(raw.parked??{})
    .filter(([key])=>key!==pending?.pack).map(([key,preDraw])=>[key,read(preDraw,key)]).filter(([,preDraw])=>preDraw));
  return {pending,parked};
}
function normalizeGameSave(raw,now=Date.now(),preservePending=false){
    if(!raw||!Array.isArray(raw.keys)||!Number.isFinite(raw.draws))throw new Error('Invalid save');
    const keys=Array.isArray(raw.keys)?[...new Set(raw.keys.filter(validKey))]:[];
    const present=new Set(keys);
    const favorites=Array.isArray(raw.favorites)?[...new Set(raw.favorites.filter(key=>present.has(key)))]:[];
    const validWish=id=>Number.isInteger(id)&&id>=0&&id<WISH_BY_ID.length;
    const cardWishes=Object.fromEntries(Object.entries(raw.cardWishes??{}).filter(([key,id])=>present.has(key)&&validWish(id)&&id>0));
    const wishHistory=Array.isArray(raw.wishHistory)?raw.wishHistory.slice(-RECENT_WISH_LIMIT).map(id=>validWish(id)?id:0):
      keys.slice(-RECENT_WISH_LIMIT).map(key=>applyWish(loadPerson(key),cardWishes[key]).wishId);
    const drama=dramaState(raw.drama);
    const packs=Object.fromEntries(Object.entries(raw.packs??{}).filter(([key,count])=>validPackKey(key)&&Number.isInteger(count)&&count>0));
    if(raw.baseLimited!==true)packs['base:1']=BASE_START; // the basic pack used to be endless: every player starts the limited version with ten
    const currentPack=validPackKey(raw.currentPack)&&packs[raw.currentPack]?raw.currentPack:(Object.keys(packs)[0]??'base:1');
    const market=readMarket(raw.market);
    const rt=raw.trophy,cnt=v=>Number.isSafeInteger(v)&&v>=0?v:0,cmap=(o,max)=>Object.fromEntries(Object.entries(o&&typeof o==='object'?o:{}).filter(([k,v])=>k.length<12&&Number.isSafeInteger(v)&&v>=0&&v<max).slice(0,80));
    const trophy=rt&&typeof rt==='object'?{seen:cmap(rt.seen,20),n:rt.n&&typeof rt.n==='object'?cmap(rt.n,1e9):null,legacy:rt.n?undefined:{market:cnt(rt.market),gifts:cnt(rt.gifts),ads:cnt(rt.ads),streak:cnt(rt.streak)},kinds:Array.isArray(rt.kinds)?rt.kinds.filter(k=>typeof k==='string'&&!!PACK_KINDS[k]).slice(0,200):[],day:typeof rt.day==='string'?rt.day.slice(0,12):''}:null;
    const level=raw.level&&Number.isSafeInteger(raw.level.lv)&&raw.level.lv>=1&&Number.isInteger(raw.level.charge)&&raw.level.charge>=0&&raw.level.charge<10?{lv:raw.level.lv,charge:raw.level.charge,tints:Array.isArray(raw.level.tints)?raw.level.tints.slice(0,raw.level.charge).map(t=>Math.max(0,Math.min(4,t|0))):[]}:{lv:1,charge:0,tints:[]};
    const freeUsed=Array.isArray(raw.freeUsed)?raw.freeUsed.filter(k=>typeof k==='string'&&k.length<20).slice(0,20):[];
    const giftDay=raw.giftDay&&typeof raw.giftDay.day==='string'&&Number.isInteger(raw.giftDay.count)?{day:raw.giftDay.day.slice(0,12),count:Math.max(0,raw.giftDay.count)}:null;
    const pastLives=Object.fromEntries(Object.entries(raw.pastLives??{}).filter(([key,name])=>present.has(key)&&typeof name==='string').map(([key,name])=>[key,name.slice(0,20)]));
    const nameOverrides=Object.fromEntries(Object.entries(raw.nameOverrides??{}).filter(([key,name])=>present.has(key)&&typeof name==='string').map(([key,name])=>[key,name.slice(0,20)]));
    const gifted=Array.isArray(raw.gifted)?raw.gifted.filter(key=>present.has(key)):[];
    const urPity=readUrPity(raw.urPity,keys,gifted);
    // a pre-drawn pack keeps all of its cards, so neither a reload nor a detour can redraw it
    const readPending=p=>validPack(p?.cards)?{cards:p.cards.slice(0,1),queue:validDramaQueue(p.queue),name:typeof p.name==='string'?p.name.slice(0,20):undefined,wishId:p.wishId,pack:validPackKey(p.pack)?p.pack:'base:1',
      rest:Array.isArray(p.rest)&&p.rest.length<10&&p.rest.every(c=>c&&validPack([c.key])&&Number.isInteger(c.tier))?p.rest.map(c=>({key:c.key,wishId:c.wishId,queue:validDramaQueue(c.queue),tier:c.tier})):undefined}:null;
    const preDraws=preservePending?migrateDrawPending(raw,packs):raw;
    let pending=readPending(preDraws.pending);
    const parked=Object.fromEntries(Object.entries(preDraws.parked&&typeof preDraws.parked==='object'?preDraws.parked:{}).filter(([k])=>validPackKey(k)).map(([k,p])=>[k,readPending(p)]).filter(([,p])=>p).slice(0,80));
    if(pending&&!preservePending){
      const person=availableWish(applyWish(loadPerson(pending.cards[0]),pending.wishId),new Set(wishHistory));
      pending.wishId=person.wishId;
      if(!pending.rest&&packCards(pending.pack)<=1)pending.rest=[];
      if(!packKind(pending.pack).famous&&dramaScore(person)<requiredDrama(drama)&&!pending.rest?.length){
        const carried=pending.queue.concat(person.historical?pending.cards:[]);
        drama.queue=[...new Set([...drama.queue,...carried])];
        pending=null;
      }
    }
    return {keys,favorites,wishHistory,cardWishes,pending,draws:Number.isSafeInteger(raw.draws)&&raw.draws>=0?raw.draws:0,sound:raw.sound!==false,guideSeen:raw.guideSeen===true,drama,packs,currentPack,market,gifted,pastLives,nameOverrides,freeUsed,giftDay,trophy,level,parked,baseLimited:true,chests:Number.isSafeInteger(raw.chests)&&raw.chests>=0?raw.chests:0,pity:readPity(raw.pity,.8,keys),pitySR:readPity(raw.pitySR,.5,keys),urPity,buffs:readBuffs(raw.buffs,now)};
}
save=load();
const loadCollectedPerson=key=>{const person=applyWish(loadPerson(key),save.cardWishes[key]),name=save.nameOverrides?.[key];return name?{...person,name}:person;};
let drawSync=null,drawState=null;
const drawMode=()=>drawSync?.mode()??'local';
const drawNow=()=>drawMode()==='server'?drawSync.now():Date.now();
const streakDeadline=()=>drawMode()==='server'?(drawState?.streakUntil??0):save.buffs.streakUntil;
function drawUnavailable(error){
  const text={DRAW_OFFLINE:'请联网后再继续，进度以云端为准。',DRAW_BUSY:'正在核对云端进度，请稍后再试。',DRAW_PREVIOUS:'已找回上一笔进度，请重新确认操作。',DRAW_PENDING:'正在确认上一笔结果，重试会先查原回执。',GIFT_LIMIT:'今日礼物已领完',GIFT_OWNED:'已拥有这张卡',SAVE_LIMIT_EXCEEDED:'本次结算会超过云存档上限，原进度和库存已保留。如需核验请联系站长。',SAVE_VALIDATION_BUSY:'云存档校验暂时繁忙，稍后可重试。'}[error]??'云端进度已变化，请核对后重试。';
  const status=byId('giftMessage')??byId('modAllOpenStatus');
  if(status&&dialog.open){status.hidden=false;status.textContent=text;return;}
  openDialog('云端进度',`<p class="gift-message" role="status">${text}</p>`);
}
async function requestDraw(action,input){
  const answer=await drawSync.submit(action,input);
  if(answer?.conflict)return null;
  if(answer?.receipt&&answer.current)return answer.receipt.result;
  if(answer?.receipt)showRecoveredDraw(answer.receipt.result);
  else drawUnavailable(answer?.error??'DRAW_PENDING');
  if(answer?.error&&answer.error!=='DRAW_BUSY'&&answer.error!=='DRAW_PENDING')drawSync.refresh();
  return null;
}
function drawCards(result){
  return result.cards.map(card=>{
    const person=applyWish(loadPerson(card.key),card.wishId);
    return card.name?{...person,name:card.name}:person;
  });
}
function showRecoveredDraw(result){
  const count=result.cards?.length??0;
  if(count)openDialog('已找回上次结果',`<p>上次操作已入账，共获得 ${count} 张卡。</p>`);
}
function applyDrawMirror(raw,present=false){
  const sound=save.sound,guideSeen=save.guideSeen;
  save=normalizeGameSave(raw,drawNow(),true);
  save.sound=sound;save.guideSeen=guideSeen;
  unreadableSave=false;
  resetTrophyAgg();pending=savedPending();
  applyLevel();initTrophies();
  if(!present){shownFromSave();renderLevel();}
  counters();
  if(!opening&&!chestBusy&&!swapping){syncCurrentPack();if(screen==='market')renderMarket();if(screen==='binder')renderBinder();}
}
function drawStateChanged(state){
  drawState=state;
  renderBuffs();if(screen==='market')renderMarket();
}
function queueDrawPresentation(result){
  for(const {tier,units} of result.experience)chargeQueue.push(chargeItem(tier,units,'pack'));
  for(const {id,step,tier,units,last} of result.trophies){
    dockCharges.push(chargeItem(tier,units,'dock','奖杯'));
    if(last){const track=TROPHY_TRACKS.find(track=>track.id===id);if(track)bannerQueue.push({track,level:step});}
  }
  nextBanner();flushTrophyExp();
}
function storeSave(){
  if(drawMode()!=='local')return true;
  if(unreadableSave)return false;
  try{save.buffs=readBuffs(save.buffs);localStorage.setItem(STORE,JSON.stringify(save));storageIssue=false;return true;}
  catch{storageIssue=true;return false;}
}
function originalLevelWeights(lv){
  const k=.045,t=(1-Math.exp(-k*(lv-1)))/(1-Math.exp(-k*(LEVEL_REFERENCE-1)));
  return LEVEL_START.map((a,i)=>a**(1-t)*LEVEL_FULL[i]**t);
}
function weightShares(weights){
  const total=weights.reduce((sum,w)=>sum+w,0);
  return weights.map(w=>w/total);
}
// Keep the original first step past 100, then taper toward each target.
function levelWeights(lv){
  const weights=originalLevelWeights(lv),extra=lv-LEVEL_REFERENCE;
  if(extra<=0)return weights;
  const rare=weightShares(weights)[1];
  const high=HIGH_LEVEL_CURVES.map(({start,gap,rate})=>start-gap*Math.expm1(rate*extra));
  return [1-rare-high.reduce((sum,p)=>sum+p,0),rare,...high];
}
function applyLevel(){BASE_CARD_WEIGHTS.splice(0,5,...levelWeights(save.level.lv));}
save.level??={lv:1,charge:0};
applyLevel();

// Romanized given and family names by language, for guessing where a typed Latin-letter name comes from.
// Scores every language by how likely its people are to carry this Latin-letter name; the phone language only tips close calls.
function latinNameLanguage(name){
  const score={};const add=(lang,w)=>{score[lang]=(score[lang]??0)+w;};
  const letters=[[/[ñ]/i,'es',2.5],[/[ãõ]/i,'pt',3],[/[ç]/i,'pt',.8],[/[ç]/i,'fr',.8],[/[ç]/i,'tr',.6],[/[ğşı]/i,'tr',4],[/[äöüß]/i,'de',1.6],[/[öü]/i,'tr',.8],[/[éèêëàâîôûùœ]/i,'fr',1.6],[/[ìòù]/i,'it',1.2],[/[ąęłżźśćń]/i,'de',3],[/[őű]/i,'de',3],[/[åæø]/i,'de',3],[/[ăâđêôơư]|[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i,'vi',5]];
  for(const [re,lang,w] of letters)if(re.test(name))add(lang,w);
  const words=deaccent(name).split(/[^a-z]+/).filter(Boolean);
  for(const [i,word] of words.entries()){
    const known=NAME_INDEX.get(word)??NAME_INDEX.get(word.replace(/-/g,''));
    if(known)for(const lang of known)add(lang,3/known.length);
    else for(const [end,lang,w] of NAME_SUFFIXES)if(word.length>end.length+1&&word.endsWith(end)){add(lang,w);break;}
    if(i===0&&words.length>1&&NAME_INDEX.get(words.slice(0,2).join(''))){for(const lang of NAME_INDEX.get(words.slice(0,2).join('')))add(lang,1);}
  }
  // two Chinese syllables or a Korean/Japanese structure tell more than single words
  if(words.length&&words.every(w=>/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(i|u|v|a|o|e|ai|ei|ao|ou|an|en|ang|eng|ong|ia|ie|iao|iu|ian|in|iang|ing|iong|ua|uo|uai|ui|uan|un|uang|ueng|ve|van|vn|er)+$/.test(w)&&w.length<=12))add('zh',1.2);
  const langs=(navigator.languages?.length?navigator.languages:[navigator.language||'']).map(l=>l.toLowerCase().slice(0,2));
  const phone={en:'en',es:'es',pt:'pt',fr:'fr',it:'it',de:'de',nl:'de',pl:'de',sv:'de',da:'de',nb:'de',fi:'de',cs:'de',hu:'de',ro:'de',ru:'ru',uk:'ru',tr:'tr',vi:'vi',th:'th',tl:'tl',fil:'tl',id:'id',ms:'id',ko:'ko',ja:'ja',zh:'zh',ar:'ar',fa:'fa',hi:'hi',ur:'ur',bn:'hi',sw:'ea',am:'ea',yo:'wa',ig:'wa',ha:'wa'};
  const prior=phone[langs[0]];if(prior)add(prior,.7);
  const best=Object.entries(score).sort((a,b)=>b[1]-a[1]);
  if(!best.length||best[0][1]<=.7&&!prior)return 'en';
  return best[0][0];
}

/* ---------- languages: the game is written in Chinese and translated where it is shown ----------
   Every text node and label is passed through tr() as it appears: exact phrases first, then patterns
   (numbers, 「国家 · 时期」 lines, trophy goals), each captured piece translated in turn. */
const LANGS=[['en','English'],['zh','简体中文'],['zh-Hant','繁體中文'],['ja','日本語'],['ko','한국어'],['es','Español'],['pt','Português'],['fr','Français'],['de','Deutsch'],['it','Italiano'],['ru','Русский'],['ar','العربية'],['hi','हिन्दी'],['id','Bahasa Indonesia'],['tr','Türkçe'],['vi','Tiếng Việt'],['th','ไทย']];
const I18N={}; // lang -> {words:{zh:text}, pats:{id:template}}
// wishes are built from templates: fill a language's templates with the same picks as the Chinese
function i18nWishes(lang,M){
  const W=I18N[lang].words;
  for(const [pattern,opts] of WISH_CALLS){
    const ep=M[pattern];if(!ep||pattern==='{}')continue;
    const zo=opts.map(o=>o.split('/')),eo=opts.map(o=>M[o]?.split('/'));
    if(eo.some(x=>!x))continue;
    const indexed=/\{\d\}/.test(ep);
    const walk=(k,zt,picks)=>{
      if(k===zo.length){let n=0;W[zt]=indexed?ep.replace(/\{(\d)\}/g,(_,d)=>eo[d][picks[d]]):ep.replace(/\{\}/g,()=>eo[n][picks[n++]]);return;}
      zo[k].forEach((z,i)=>walk(k+1,zt.replace('{}',z),[...picks,i]));
    };
    walk(0,pattern,[]);
  }
}
// patterns: id, regex over the Chinese text. $1.. in a language's template are filled with the (translated) captures.
const I18N_PATS=[
  ['lv',/^([\d,]+) 级$/],['lvSplash',/^([\d,]+)级$/],['pts',/^([\d,]+) 分$/],['cards',/^([\d,]+)张$/],['times',/^([\d,]+) ?次$/],['countX',/^×([\d,]+)$/],
  ['bornDBC',/^公元前([\d,]+)年([\d,]+)月([\d,]+)日出生$/],['bornD',/^公元([\d,]+)年([\d,]+)月([\d,]+)日出生$/],['yearAD',/^公元([\d,]+)年$/],['yearsM',/^年([\d,]+)个月$/],['quote',/^「(.+)」$/],['rankOf',/^第 ([\d,]+) 名 \/ ([\d,]+) 人$/],['rankN',/^第 ([\d,]+) 名$/],['peopleN',/^([\d,]+) 人$/],['beyond',/^超越了 ([\d.]+)% 的人类。$/],['tooEarly',/^(.+)要到 (-?\d+) 年前后才出现。$/],
  ['bornBC',/^公元前([\d,]+)年出生$/],['bornMBC',/^公元前([\d,]+)年([\d,]+)月出生$/],['bornM',/^公元([\d,]+)年([\d,]+)月出生$/],['topOf',/^全人类排名前([\d,]+)分之一$/],['born',/^(?:公元)?([\d,]+)年出生$/],['yearBC',/^公元前([\d,]+)年$/],['year',/^([\d,]+)年$/],
  ['ageY',/^([\d,]+)岁$/],['ageYM',/^([\d,]+)岁([\d,]+)个月$/],['ageM',/^([\d,]+)个月$/],['yearsMonths',/^岁([\d,]+)个月$/],
  ['collected',/^已收录 ([\d,]+) 张卡 · ([\d,]+) 张已收藏$/],['rankAria',/^(\w+) ([\d,]+)，查看卡片排名$/],
  ['attrAria',/^(.+)，([\d,]+) 分(?:，(\w+)级)?，超越了 ([\d.]+)% 的人类，查看排名$/],
  ['giftQuota',/^今日已领取 (\d+) \/ (\d+) 份礼物$/],
  ['shelfReset',/^货架重置$/],['goldLv',/^([\d,]+)级可免费领取$/],
  ['g_open',/^开启 ([\d,]+) 包$/],['g_cards',/^拥有 ([\d,]+) 张卡$/],['g_level',/^升到 ([\d,]+) 级$/],['g_tier',/^拥有 ([\d,]+) 张 (R|SR|SSR|UR)$/],['g_rainbow',/^集齐 ([\d,]+) 种稀有度$/],
  ['g_places',/^收集 ([\d,]+) 个地区的人$/],['g_home',/^同一个地区收集 ([\d,]+) 人$/],['g_eras',/^五个时代各收集 ([\d,]+) 人$/],['g_old',/^收集 ([\d,]+) 个公元前 5000 年以前出生的人$/],
  ['g_now',/^收集 ([\d,]+) 个 1950 年以后出生的人$/],['g_roles',/^收集 ([\d,]+) 种职业$/],['g_elders',/^收集 ([\d,]+) 位活过 80 岁的人$/],['g_century',/^收集 ([\d,]+) 位活过 100 岁的人$/],
  ['g_babies',/^收集 ([\d,]+) 个不满 1 岁的人$/],['g_talents',/^收集 ([\d,]+) 种不同的天赋$/],['g_gifted',/^拥有 ([\d,]+) 张带 3 个以上天赋的卡$/],['g_genius',/^拥有 ([\d,]+) 个 SSR 以上的天赋$/],
  ['g_peak',/^拥有 ([\d,]+) 张单项属性达到 SSR 的卡$/],['g_hex',/^拥有 ([\d,]+) 张六项属性都不低于 60 的卡$/],['g_attr',/^拥有 ([\d,]+) 张(.+)达到 R 的卡$/],
  ['g_kinds',/^开过 ([\d,]+) 种卡包$/],['g_ten',/^开启 ([\d,]+) 个 10 张的卡包$/],['g_gold',/^开启 ([\d,]+) 个黄金包$/],['g_blue',/^开启 ([\d,]+) 个稀有类卡包$/],
  ['g_twin',/^([\d,]+) 次在一包里开出 2 张以上 SR$/],['g_hot',/^连续 ([\d,]+) 包都开出 R 以上$/],['g_dry',/^连续 ([\d,]+) 包只开出 N$/],['g_night',/^在凌晨 0–5 点开启 ([\d,]+) 包$/],
  ['g_dawn',/^在清晨 5–8 点开启 ([\d,]+) 包$/],['g_streak',/^连续 ([\d,]+) 天开包$/],['g_market',/^在市场领取 ([\d,]+) 包$/],['g_refresh',/^刷新货架 ([\d,]+) 次$/],
  ['g_past',/^回忆起 ([\d,]+) 个前世$/],['g_namesake',/^找到 ([\d,]+) 个同名的人$/],['g_fav',/^收藏 ([\d,]+) 张卡$/],['g_shares',/^分享 ([\d,]+) 次卡片$/],['g_gifts',/^领取 ([\d,]+) 份礼物$/],
  ['g_total',/^获得 ([\d,]+) 个奖杯$/],
  ['expGain',/^(.+) exp\+([\d,]+)$/],['pastOf',/^(.+)的前世是：$/],
  ['packN',/^(.+包) ([\d,]+)张$/],['rarePack',/^稀有(.+)包$/],['pack',/^(.+)包$/], // the generic ones last
];
let LANG='zh';
const LANG_KEY='archive-lang';
function langReady(code){return LANGS.some(([available])=>available===code);}
function detectLang(){
  const supported=code=>LANGS.some(([available])=>available===code)&&langReady(code);
  try{
    const saved=localStorage.getItem(LANG_KEY);
    if(supported(saved))return saved;
  }catch{}
  const preferred=navigator.languages?.length?navigator.languages:[navigator.language];
  for(const locale of preferred){
    if(!locale)continue;
    const [base,variant]=locale.toLowerCase().split(/[-_]/);
    const code=base==='zh'&&['hant','tw','hk','mo'].includes(variant)?'zh-Hant':base;
    if(supported(code))return code;
  }
  return 'en';
}
const HAN=/[一-鿿]/;
function trIn(lang,s){
  const pack=I18N[lang];if(!pack)return null;
  const hit=pack.words[s];if(hit!==undefined)return hit;
  if(s.startsWith('「')&&s.endsWith('」')){
    const wish=s.slice(1,-1);
    const translation=(lang==='en'?historicalProfileWishes.get(wish):null)??pack.words[wish];
    // A missing wish must fall through to the English lookup, not just change its quotation marks.
    return translation&&translation!==wish?pack.pats.quote.replace('$1',()=>translation):null;
  }
  for(const [id,re] of I18N_PATS){
    const m=s.match(re);if(!m)continue;
    const tpl=pack.pats[id];if(tpl===undefined)continue;
    const num=x=>/^\d{1,3}(,\d{3})+$/.test(x)?Number(x.replace(/,/g,'')).toLocaleString(lang==='zh-Hant'?'zh':lang):x; // grouped numbers follow the language
    return typeof tpl==='function'?tpl(...m.slice(1).map(x=>x===undefined?x:HAN.test(x)?tr(x,lang):(/^[\d,]+$/.test(x)?x.replace(/,/g,''):x))):tpl.replace(/\$(\d)/g,(_,i)=>{const x=m[i]??'';return HAN.test(x)?tr(x,lang):num(x);});
  }
  if(s.includes(' · ')){const parts=s.split(' · ').map(p=>tr(p,lang));return parts.join(' · ');}
  return null;
}
// translate one piece of Chinese text into the current language (English, then the original, when a phrase is missing)
function tr(s,lang=LANG){
  if(lang==='zh'||!s||!HAN.test(s))return s;
  if(lang==='zh-Hant')return I18N[lang].words[s]??toHant(s);
  const t=s.trim();if(!t)return s;
  if(lang!=='zh-Hant'){const latin=NAME_LATIN.get(t);if(latin){const n=localName(t,lang)??latin;return t===s?n:s.replace(t,n);}}
  let out=trIn(lang,t)??(lang!=='en'?trIn('en',t):null);
  if(out===null)return s;
  const post=I18N[lang]?.post;if(post)out=post(out);
  return t===s?out:s.replace(t,out);
}
// ---- the page: every text node and label goes through tr() as it appears ----
const I18N_ATTRS=['aria-label','title','placeholder','alt'];
const i18nSrc=new WeakMap();
function trNode(node){
  if(node.nodeType===3){
    const v=node.nodeValue,known=i18nSrc.get(node);
    if(known&&v===known.out)return;
    const src=known&&v===known.out?known.src:v;
    if(!HAN.test(src)&&!known){return;}
    const out=tr(src);i18nSrc.set(node,{src,out});
    if(out!==v)node.nodeValue=out;
  }else if(node.nodeType===1){
    if(node.closest('script,style'))return;
    for(const a of I18N_ATTRS){
      const v=node.getAttribute(a);if(!v)continue;
      const key='__i18n_'+a,known=node[key];
      if(known&&v===known.out)continue;
      if(!HAN.test(v))continue;
      const out=tr(v);node[key]={src:v,out};if(out!==v)node.setAttribute(a,out);
    }
    const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,I18N_SKIP);let n=w.nextNode();
    while(n){if(n.nodeType===3)trNode(n);else if(n!==node)for(const a of I18N_ATTRS)if(n.hasAttribute(a))trAttrs(n);n=w.nextNode();}
  }
}
function trAttrs(el){
  for(const a of I18N_ATTRS){
    const v=el.getAttribute(a);if(!v)continue;
    const key='__i18n_'+a,known=el[key];
    if(known&&v===known.out)continue;
    if(!HAN.test(v))continue;
    const out=tr(v);el[key]={src:v,out};if(out!==v)el.setAttribute(a,out);
  }
}
// the game's own <script> text is never page text: skipping it saves converting megabytes on a language change
const I18N_SKIP={acceptNode:n=>n.nodeName==='SCRIPT'||n.nodeName==='STYLE'?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT};
let i18nObserver=null;
function i18nWatch(){
  i18nObserver?.disconnect();
  if(LANG==='zh')return;
  trNode(document.body);
  i18nObserver=new MutationObserver(list=>{
    for(const m of list){
      if(m.type==='characterData')trNode(m.target);
      else if(m.type==='attributes')trAttrs(m.target);
      else for(const n of m.addedNodes)if(n.nodeType===3||n.nodeType===1&&!n.closest?.('script,style'))trNode(n);
    }
  });
  i18nObserver.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:I18N_ATTRS});
}
// put every node back to its Chinese source, then translate again (used when the language changes)
function i18nRestore(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,I18N_SKIP);let n=w.currentNode;
  while(n){
    if(n.nodeType===3){const k=i18nSrc.get(n);if(k&&n.nodeValue===k.out)n.nodeValue=k.src;i18nSrc.delete(n);}
    else for(const a of I18N_ATTRS){const k=n['__i18n_'+a];if(k&&n.getAttribute(a)===k.out)n.setAttribute(a,k.src);delete n['__i18n_'+a];}
    n=w.nextNode();
  }
}
const __customI18n={};
const __localeLoading=new Map();
function __applyCustomWords(code){
  if(!I18N[code])return;
  if(__customI18n[code])Object.assign(I18N[code].words,__customI18n[code]);
}
window.__registerLocale=function(code,data){
  I18N[code]={ready:true,words:{...(data.words||{})},pats:{...(data.pats||{})}};
  if(typeof data.post==='function')I18N[code].post=data.post;
  if(data.wishMap)i18nWishes(code,data.wishMap);
  __applyCustomWords(code);
};
function loadSingleLocale(code){
  if(code==='zh'||I18N[code]?.ready)return Promise.resolve();
  if(window.__PRELOADED_LOCALES__?.[code]){
    window.__registerLocale(code,window.__PRELOADED_LOCALES__[code]);
    return Promise.resolve();
  }
  if(__localeLoading.has(code))return __localeLoading.get(code);
  const p=new Promise((resolve,reject)=>{
    const s=document.createElement('script');
    s.src='./locales/'+encodeURIComponent(code)+'.js';
    s.onload=()=>{__localeLoading.delete(code);resolve();};
    s.onerror=()=>{__localeLoading.delete(code);reject(new Error('Failed to load locale '+code));};
    document.head.appendChild(s);
  });
  __localeLoading.set(code,p);
  return p;
}
async function loadLocale(code){
  if(code==='zh')return;
  const tasks=[loadSingleLocale(code)];
  if(code!=='en'&&code!=='zh-Hant')tasks.push(loadSingleLocale('en'));
  await Promise.all(tasks);
}
function addTranslations(map){
  for(const [code,words] of Object.entries(map||{})){
    __customI18n[code]=Object.assign(__customI18n[code]||{},words);
    __applyCustomWords(code);
  }
  if(LANG!=='zh'&&I18N[LANG]?.ready){i18nObserver?.disconnect();i18nRestore();i18nWatch();}
}
const OFFICIAL_KANT_LOCALE={
  'en':['Königsberg','Kingdom of Prussia'],
  'zh-Hant':['哥尼斯堡','普魯士王國'],
  'ja':['ケーニヒスベルク','プロイセン王国'],
  'ko':['쾨니히스베르크','프로이센 왕국'],
  'es':['Königsberg','Reino de Prusia'],
  'pt':['Königsberg','Reino da Prússia'],
  'fr':['Königsberg','Royaume de Prusse'],
  'de':['Königsberg','Königreich Preußen'],
  'it':['Königsberg','Regno di Prussia'],
  'ru':['Кёнигсберг','Королевство Пруссия'],
  'ar':['كونيغسبرغ','مملكة بروسيا'],
  'hi':['कोनिग्सबर्ग','प्रशा का राज्य'],
  'id':['Königsberg','Kerajaan Prusia'],
  'tr':['Königsberg','Prusya Krallığı'],
  'vi':['Königsberg','Vương quốc Phổ'],
  'th':['เคอนิชส์แบร์ค','ราชอาณาจักรปรัสเซีย'],
};
const OFFICIAL_BUFFETT_LOCALE={
  'en':['Investor','I want to save a little more and buy a few more shares.','I want to find a company I’d still be happy to own in ten years.','I hope my children use the shares I leave behind to help people who truly need it.'],
  'zh-Hant':['投資家','想再攢一點錢，多買幾股。','想找到一家過十年我還願意持有的公司。','希望孩子們把我留下的股票，用在真正需要的人身上。'],
  'ja':['投資家','もう少しお金を貯めて、株をあと何株か買いたい。','十年後も持ち続けたいと思える会社を見つけたい。','私が残す株を、子どもたちが本当に必要としている人のために役立ててほしい。'],
  'ko':['투자자','돈을 조금 더 모아 주식을 몇 주 더 사고 싶다.','10년 뒤에도 계속 보유하고 싶은 회사를 찾고 싶다.','내가 남긴 주식을 아이들이 정말 도움이 필요한 사람들을 위해 써 주면 좋겠다.'],
  'es':['Inversor','Quiero ahorrar un poco más y comprar unas cuantas acciones más.','Quiero encontrar una empresa cuyas acciones aún quiera conservar dentro de diez años.','Espero que mis hijos usen las acciones que les dejo para ayudar a quienes de verdad lo necesitan.'],
  'pt':['Investidor','Quero poupar um pouco mais e comprar mais algumas ações.','Quero encontrar uma empresa cujas ações eu ainda queira manter daqui a dez anos.','Espero que meus filhos usem as ações que deixo para ajudar quem realmente precisa.'],
  'fr':['Investisseur','Je veux économiser un peu plus pour acheter quelques actions de plus.','Je veux trouver une entreprise dont je voudrais encore garder les actions dans dix ans.','J’espère que mes enfants utiliseront les actions que je laisse pour aider ceux qui en ont vraiment besoin.'],
  'de':['Investor','Ich möchte noch etwas sparen und ein paar weitere Aktien kaufen.','Ich möchte ein Unternehmen finden, dessen Aktien ich auch in zehn Jahren noch halten will.','Ich hoffe, meine Kinder nutzen die Aktien, die ich hinterlasse, um Menschen zu helfen, die es wirklich brauchen.'],
  'it':['Investitore','Voglio risparmiare un po’ di più e comprare qualche altra azione.','Voglio trovare un’azienda di cui vorrei ancora possedere le azioni tra dieci anni.','Spero che i miei figli usino le azioni che lascio per aiutare chi ne ha davvero bisogno.'],
  'ru':['Инвестор','Хочу накопить ещё немного и купить ещё несколько акций.','Хочу найти компанию, акциями которой буду рад владеть и через десять лет.','Надеюсь, дети используют оставленные мной акции, чтобы помочь тем, кто действительно в этом нуждается.'],
  'ar':['مستثمر','أريد أن أدّخر المزيد قليلًا وأشتري بضعة أسهم أخرى.','أريد أن أجد شركة يسعدني الاحتفاظ بأسهمها بعد عشر سنوات.','آمل أن يستخدم أبنائي الأسهم التي أتركها لمساعدة من يحتاجون إليها حقًا.'],
  'hi':['निवेशक','मैं थोड़ा और पैसा बचाकर कुछ और शेयर खरीदना चाहता हूँ।','मैं ऐसी कंपनी ढूँढना चाहता हूँ जिसके शेयर दस साल बाद भी रखना चाहूँ।','उम्मीद है कि मेरे बच्चे मेरे छोड़े शेयरों से उन लोगों की मदद करेंगे जिन्हें सचमुच ज़रूरत है।'],
  'id':['Investor','Aku ingin menabung sedikit lagi dan membeli beberapa lembar saham lagi.','Aku ingin menemukan perusahaan yang sahamnya masih ingin kumiliki sepuluh tahun lagi.','Semoga anak-anakku memakai saham yang kutinggalkan untuk membantu orang yang benar-benar membutuhkan.'],
  'tr':['Yatırımcı','Biraz daha para biriktirip birkaç hisse daha almak istiyorum.','On yıl sonra da hisselerini elimde tutmak isteyeceğim bir şirket bulmak istiyorum.','Umarım çocuklarım bıraktığım hisseleri gerçekten ihtiyacı olan insanlara yardım etmek için kullanır.'],
  'vi':['Nhà đầu tư','Tôi muốn dành dụm thêm một chút để mua thêm vài cổ phiếu.','Tôi muốn tìm một công ty mà mười năm nữa tôi vẫn muốn nắm giữ cổ phiếu.','Tôi mong các con dùng số cổ phiếu tôi để lại để giúp những người thực sự cần.'],
  'th':['นักลงทุน','อยากเก็บเงินเพิ่มอีกหน่อยแล้วซื้อหุ้นอีกสักสองสามหุ้น','อยากเจอบริษัทที่อีกสิบปีฉันก็ยังอยากถือหุ้นอยู่','หวังว่าลูก ๆ จะใช้หุ้นที่ฉันทิ้งไว้ช่วยคนที่ต้องการความช่วยเหลือจริง ๆ'],
};
const patchedExtraLocales=new Set();
function patchOfficialLocaleExtras(code){
  if(!code||code==='zh'||patchedExtraLocales.has(code))return;
  const words=I18N[code]?.words;
  if(!words)return;
  patchedExtraLocales.add(code);
  const k=OFFICIAL_KANT_LOCALE[code];
  if(k)Object.assign(words,{'哥尼斯堡':k[0],'普鲁士王国':k[1]});
  const b=OFFICIAL_BUFFETT_LOCALE[code];
  const src=typeof HISTORICAL_PROFILES!=='undefined'&&HISTORICAL_PROFILES[BUFFETT_ID]?.[3];
  if(b&&src){
    words['投资家']=b[0];
    src.forEach(([,wish],i)=>{
      const w=b[i+1];
      if(!w)return;
      if(code==='zh-Hant')words[`「${wish}」`]=`「${w}」`;
      else words[wish]=w;
    });
  }
}
let __langSeq=0;
function applyLangNow(code,persist){
  patchOfficialLocaleExtras(code);
  if(code!=='zh'&&code!=='zh-Hant')patchOfficialLocaleExtras('en');
  i18nObserver?.disconnect();i18nRestore();
  LANG=code;document.documentElement.lang=code;
  const heading=byId('gameTitle');
  heading.firstElementChild.textContent=tr('1000亿');
  heading.lastChild.nodeValue=tr('分之一');
  byId('gameTagline').textContent=tr('从地球历史上的所有人类中抽一个！');
  document.title=tr('1000亿分之一');
  if(persist)try{localStorage.setItem(LANG_KEY,code);}catch{}
  i18nWatch();
  document.dispatchEvent(new Event('langchange'));
}
function setLang(code,persist=true){
  if(!langReady(code))code='zh';
  const seq=++__langSeq;
  const needsLoad=code!=='zh'&&(!I18N[code]?.ready||(code!=='en'&&code!=='zh-Hant'&&!I18N.en?.ready));
  if(!needsLoad){applyLangNow(code,persist);return;}
  if(persist)try{localStorage.setItem(LANG_KEY,code);}catch{}
  loadLocale(code).then(()=>{
    if(seq!==__langSeq)return;
    applyLangNow(code,persist);
  }).catch(err=>{
    console.warn('[i18n] 懒加载语言失败，回退简体中文:',err);
    if(seq===__langSeq)applyLangNow('zh',false);
  });
}
const LANG_ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="3.5" width="12" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.6 12.6 8.5 6.3l2.9 6.3M6.6 10.5h3.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="9.5" y="8.5" width="12" height="12" rx="3" fill="#fffdf8" stroke="currentColor" stroke-width="1.5"/><text x="15.5" y="18.3" text-anchor="middle" font-size="8.6" font-weight="700" fill="currentColor" font-family="system-ui,sans-serif">文</text></svg>';

// I18N.en extracted to /locales/en.js (lazy-loaded on demand)

// Traditional Chinese: converted from the Simplified text as it is shown.
const S2T={"专": "專", "业": "業", "东": "東", "丝": "絲", "丢": "丟", "两": "兩", "个": "個", "临": "臨", "为": "為", "丽": "麗", "义": "義", "乌": "烏", "乐": "樂", "乔": "喬", "习": "習", "乡": "鄉", "书": "書", "买": "買", "乱": "亂", "争": "爭", "亏": "虧", "亚": "亞", "产": "產", "亩": "畝", "亲": "親", "亿": "億", "从": "從", "仑": "侖", "仓": "倉", "仪": "儀", "们": "們", "众": "眾", "会": "會", "伟": "偉", "传": "傳", "伤": "傷", "伦": "倫", "侬": "儂", "债": "債", "储": "儲", "兰": "蘭", "关": "關", "兴": "興", "兹": "茲", "养": "養", "内": "內", "冈": "岡", "册": "冊", "写": "寫", "军": "軍", "农": "農", "冯": "馮", "冲": "衝", "决": "決", "况": "況", "净": "淨", "凑": "湊", "凤": "鳳", "凯": "凱", "击": "擊", "刘": "劉", "则": "則", "刚": "剛", "创": "創", "别": "別", "剂": "劑", "剑": "劍", "剧": "劇", "办": "辦", "务": "務", "动": "動", "劳": "勞", "势": "勢", "勋": "勳", "匀": "勻", "区": "區", "医": "醫", "华": "華", "协": "協", "单": "單", "卖": "賣", "卢": "盧", "卤": "滷", "卧": "臥", "卫": "衛", "却": "卻", "历": "歷", "厉": "厲", "压": "壓", "厨": "廚", "参": "參", "双": "雙", "发": "發", "变": "變", "叙": "敘", "叶": "葉", "号": "號", "吕": "呂", "启": "啟", "吴": "吳", "员": "員", "咙": "嚨", "响": "響", "团": "團", "园": "園", "围": "圍", "国": "國", "图": "圖", "圆": "圓", "场": "場", "块": "塊", "坚": "堅", "坟": "墳", "堕": "墮", "墙": "牆", "壮": "壯", "声": "聲", "壳": "殼", "处": "處", "备": "備", "够": "夠", "头": "頭", "奖": "獎", "奥": "奧", "妈": "媽", "姗": "姍", "娄": "婁", "娅": "婭", "娴": "嫻", "婴": "嬰", "孙": "孫", "学": "學", "宝": "寶", "实": "實", "审": "審", "宪": "憲", "宫": "宮", "宽": "寬", "宾": "賓", "对": "對", "寻": "尋", "导": "導", "寿": "壽", "将": "將", "尔": "爾", "尝": "嘗", "尧": "堯", "尽": "盡", "属": "屬", "岁": "歲", "岚": "嵐", "岛": "島", "帅": "帥", "师": "師", "带": "帶", "帮": "幫", "广": "廣", "庆": "慶", "库": "庫", "应": "應", "庞": "龐", "废": "廢", "开": "開", "弃": "棄", "张": "張", "弥": "彌", "弹": "彈", "强": "強", "归": "歸", "当": "當", "录": "錄", "彦": "彥", "彻": "徹", "径": "徑", "忆": "憶", "态": "態", "总": "總", "恒": "恆", "恺": "愷", "悦": "悅", "惯": "慣", "戏": "戲", "战": "戰", "户": "戶", "执": "執", "扩": "擴", "扬": "揚", "抢": "搶", "护": "護", "担": "擔", "拥": "擁", "择": "擇", "挝": "撾", "挡": "擋", "挣": "掙", "挤": "擠", "挥": "揮", "捞": "撈", "损": "損", "捡": "撿", "换": "換", "掷": "擲", "摄": "攝", "摊": "攤", "撑": "撐", "攒": "攢", "数": "數", "斋": "齋", "断": "斷", "无": "無", "旧": "舊", "时": "時", "显": "顯", "晋": "晉", "晓": "曉", "晕": "暈", "暂": "暫", "术": "術", "杂": "雜", "权": "權", "条": "條", "来": "來", "杨": "楊", "枣": "棗", "标": "標", "栋": "棟", "树": "樹", "样": "樣", "档": "檔", "桥": "橋", "桨": "槳", "梦": "夢", "检": "檢", "楼": "樓", "榄": "欖", "榈": "櫚", "橱": "櫥", "欢": "歡", "欧": "歐", "毕": "畢", "汇": "匯", "汉": "漢", "汤": "湯", "沟": "溝", "没": "沒", "沧": "滄", "泽": "澤", "浅": "淺", "浆": "漿", "浇": "澆", "测": "測", "济": "濟", "浏": "瀏", "浓": "濃", "涧": "澗", "涨": "漲", "渊": "淵", "渐": "漸", "渔": "漁", "温": "溫", "湾": "灣", "湿": "濕", "满": "滿", "滩": "灘", "澜": "瀾", "灯": "燈", "灵": "靈", "炉": "爐", "点": "點", "炼": "煉", "烦": "煩", "烧": "燒", "烨": "燁", "热": "熱", "焕": "煥", "爱": "愛", "爷": "爺", "牵": "牽", "状": "狀", "犹": "猶", "独": "獨", "狱": "獄", "猎": "獵", "猫": "貓", "献": "獻", "玛": "瑪", "环": "環", "现": "現", "琼": "瓊", "瑶": "瑤", "电": "電", "画": "畫", "畅": "暢", "疯": "瘋", "盐": "鹽", "监": "監", "盖": "蓋", "着": "著", "矿": "礦", "码": "碼", "砖": "磚", "础": "礎", "礼": "禮", "禄": "祿", "禅": "禪", "积": "積", "稣": "穌", "稳": "穩", "窍": "竅", "窑": "窯", "窝": "窩", "竞": "競", "笃": "篤", "笔": "筆", "筹": "籌", "简": "簡", "篮": "籃", "类": "類", "粮": "糧", "紧": "緊", "纠": "糾", "红": "紅", "纤": "纖", "约": "約", "级": "級", "纪": "紀", "纫": "紉", "纬": "緯", "纱": "紗", "纳": "納", "纵": "縱", "纷": "紛", "纸": "紙", "纹": "紋", "纺": "紡", "纽": "紐", "线": "線", "练": "練", "组": "組", "细": "細", "织": "織", "终": "終", "绍": "紹", "经": "經", "结": "結", "绘": "繪", "给": "給", "络": "絡", "统": "統", "绢": "絹", "绣": "繡", "继": "繼", "绪": "緒", "绫": "綾", "续": "續", "绮": "綺", "绳": "繩", "维": "維", "绿": "綠", "缅": "緬", "缓": "緩", "编": "編", "缘": "緣", "缝": "縫", "缪": "繆", "罗": "羅", "聂": "聶", "职": "職", "联": "聯", "聪": "聰", "胆": "膽", "脑": "腦", "脚": "腳", "脱": "脫", "腾": "騰", "艺": "藝", "节": "節", "芦": "蘆", "苇": "葦", "苍": "蒼", "苏": "蘇", "荣": "榮", "荫": "蔭", "药": "藥", "莱": "萊", "莲": "蓮", "获": "獲", "萝": "蘿", "营": "營", "萧": "蕭", "萨": "薩", "蒋": "蔣", "蓝": "藍", "虚": "虛", "衔": "銜", "补": "補", "衬": "襯", "装": "裝", "见": "見", "观": "觀", "规": "規", "视": "視", "览": "覽", "觉": "覺", "誉": "譽", "计": "計", "认": "認", "让": "讓", "训": "訓", "议": "議", "记": "記", "讲": "講", "讷": "訥", "许": "許", "论": "論", "设": "設", "访": "訪", "证": "證", "诃": "訶", "识": "識", "诉": "訴", "诊": "診", "词": "詞", "译": "譯", "试": "試", "诗": "詩", "诚": "誠", "话": "話", "询": "詢", "该": "該", "详": "詳", "语": "語", "误": "誤", "说": "說", "请": "請", "诸": "諸", "诺": "諾", "读": "讀", "课": "課", "谁": "誰", "调": "調", "谅": "諒", "谈": "談", "谋": "謀", "谐": "諧", "谔": "諤", "谟": "謨", "谢": "謝", "谦": "謙", "谭": "譚", "谱": "譜", "贝": "貝", "贞": "貞", "负": "負", "贡": "貢", "财": "財", "贤": "賢", "败": "敗", "账": "賬", "货": "貨", "质": "質", "贩": "販", "贯": "貫", "贴": "貼", "贵": "貴", "贸": "貿", "费": "費", "贺": "賀", "贽": "贄", "贾": "賈", "资": "資", "赋": "賦", "赖": "賴", "赚": "賺", "赛": "賽", "赞": "讚", "赢": "贏", "赵": "趙", "踪": "蹤", "车": "車", "轨": "軌", "轩": "軒", "转": "轉", "轮": "輪", "软": "軟", "轻": "輕", "轼": "軾", "载": "載", "辅": "輔", "辆": "輛", "辈": "輩", "辉": "輝", "辑": "輯", "输": "輸", "辩": "辯", "边": "邊", "辽": "遼", "达": "達", "迁": "遷", "过": "過", "迈": "邁", "运": "運", "还": "還", "这": "這", "进": "進", "远": "遠", "连": "連", "迟": "遲", "迹": "跡", "选": "選", "逊": "遜", "递": "遞", "逻": "邏", "遗": "遺", "邓": "鄧", "邮": "郵", "邻": "鄰", "郑": "鄭", "酿": "釀", "释": "釋", "鉴": "鑑", "銮": "鑾", "针": "針", "钓": "釣", "钟": "鐘", "钦": "欽", "钰": "鈺", "钱": "錢", "钵": "缽", "铁": "鐵", "铃": "鈴", "铉": "鉉", "铎": "鐸", "铜": "銅", "铭": "銘", "银": "銀", "铸": "鑄", "铺": "鋪", "链": "鏈", "铿": "鏗", "销": "銷", "锐": "銳", "错": "錯", "锡": "錫", "锤": "錘", "锦": "錦", "锻": "鍛", "镀": "鍍", "镇": "鎮", "镜": "鏡", "镰": "鐮", "长": "長", "门": "門", "闪": "閃", "闭": "閉", "问": "問", "间": "間", "闵": "閔", "闷": "悶", "闹": "鬧", "闻": "聞", "阁": "閣", "阇": "闍", "阎": "閻", "阔": "闊", "队": "隊", "阳": "陽", "阵": "陣", "阶": "階", "际": "際", "陆": "陸", "陈": "陳", "险": "險", "随": "隨", "难": "難", "雾": "霧", "静": "靜", "韦": "韋", "韧": "韌", "韩": "韓", "韵": "韻", "页": "頁", "顶": "頂", "项": "項", "顺": "順", "顾": "顧", "顿": "頓", "颂": "頌", "预": "預", "领": "領", "颇": "頗", "颐": "頤", "频": "頻", "颖": "穎", "题": "題", "颜": "顏", "额": "額", "颠": "顛", "颢": "顥", "风": "風", "飞": "飛", "饭": "飯", "饰": "飾", "饱": "飽", "饲": "飼", "饵": "餌", "饼": "餅", "饿": "餓", "馈": "饋", "马": "馬", "驭": "馭", "驮": "馱", "驱": "驅", "驳": "駁", "驶": "駛", "驼": "駝", "驾": "駕", "驿": "驛", "验": "驗", "骏": "駿", "骑": "騎", "骞": "騫", "骠": "驃", "骤": "驟", "骧": "驤", "鱼": "魚", "鲁": "魯", "鲍": "鮑", "鲜": "鮮", "鸟": "鳥", "鸠": "鳩", "鸾": "鸞", "鸿": "鴻", "鹤": "鶴", "鹭": "鷺", "鹰": "鷹", "麦": "麥", "黄": "黃", "齐": "齊", "龄": "齡", "龙": "龍", "龚": "龔", "并": "並", "杰": "傑", "确": "確", "庄": "莊", "丰": "豐", "几": "幾", "么": "麼", "于": "於", "后": "後", "复": "復", "网": "網", "体": "體", "虫": "蟲", "宁": "寧", "价": "價", "坏": "壞", "筑": "築", "佣": "傭", "适": "適", "云": "雲", "扑": "撲", "与": "與", "优": "優", "儿": "兒", "厂": "廠", "听": "聽", "圣": "聖", "岭": "嶺", "异": "異", "怀": "懷", "愿": "願", "扰": "擾", "据": "據", "挂": "掛", "晒": "曬", "机": "機", "构": "構", "极": "極", "柜": "櫃", "气": "氣", "洁": "潔", "种": "種", "胜": "勝", "腊": "臘", "赶": "趕"};
const S2T_PHRASES={"头发": "頭髮", "白发": "白髮", "理发": "理髮", "发型": "髮型", "长发": "長髮", "发髻": "髮髻", "干净": "乾淨", "干活": "幹活", "干旱": "乾旱", "干粮": "乾糧", "干燥": "乾燥", "干部": "幹部", "能干": "能幹", "晒干": "曬乾", "干了": "幹了", "干的活": "幹的活", "干完": "幹完", "干重活": "幹重活", "关系": "關係", "联系": "聯繫", "轻松": "輕鬆", "放松": "放鬆", "其余": "其餘", "余下": "餘下", "业余": "業餘", "多余": "多餘", "剩余": "剩餘", "余生": "餘生", "稻谷": "稻穀", "谷物": "穀物", "谷仓": "穀倉", "五谷": "五穀", "谷场": "穀場", "晒谷": "曬穀", "制作": "製作", "制造": "製造", "制成": "製成", "缝制": "縫製", "制石": "製石", "制弓": "製弓", "制陶": "製陶", "制绳": "製繩", "制篮": "製籃", "制革": "製革", "准备": "準備", "标准": "標準", "周末": "週末", "采集": "採集", "采蜜": "採蜜", "采药": "採藥", "采摘": "採摘", "采果": "採果", "采石": "採石", "采到": "採到", "手表": "手錶", "特征": "特徵", "象征": "象徵", "舍不得": "捨不得", "精致": "精緻", "日历": "日曆", "历法": "曆法", "收获": "收穫", "皇后": "皇后", "太后": "太后", "王后": "王后", "后羿": "后羿", "天后": "天后", "影后": "影后", "战斗": "戰鬥", "奋斗": "奮鬥", "打斗": "打鬥", "斗争": "鬥爭", "恢复": "恢復", "复杂": "複雜", "重复": "重複", "回复": "回覆", "反复": "反覆", "面条": "麵條", "面包": "麵包", "面粉": "麵粉", "杂志": "雜誌", "胡子": "鬍子", "胡须": "鬍鬚", "游戏": "遊戲", "旅游": "旅遊", "游牧": "遊牧", "游历": "遊歷", "游客": "遊客", "周游": "周遊", "游荡": "遊蕩", "游玩": "遊玩", "游学": "遊學", "游侠": "遊俠", "一只": "一隻", "两只": "兩隻", "几只": "幾隻", "范围": "範圍", "示范": "示範", "模范": "模範", "规范": "規範", "伙伴": "夥伴", "伙计": "夥計", "老板": "老闆", "涂抹": "塗抹", "冲泡": "沖泡", "钟表": "鐘錶", "信息": "訊息", "视频": "影片", "网络": "網路", "质量": "品質", "默认": "預設", "屏幕": "螢幕", "软件": "軟體", "台风": "颱風", "尽管": "儘管", "尽量": "儘量", "秋千": "鞦韆", "松树": "松樹", "松林": "松林", "松鼠": "松鼠", "松子": "松子", "冬至": "冬至", "出租车": "計程車", "外卖": "外送", "网约车": "網約車", "快递": "快遞", "土豆": "馬鈴薯", "自行车": "腳踏車", "一干二净": "一乾二淨", "里程": "里程", "公里": "公里", "英里": "英里", "千里": "千里", "万里": "萬里", "邻里": "鄰里", "乡里": "鄉里", "计划": "計劃", "规划": "規劃", "策划": "策劃"};
const S2T_NAME={"于": "于", "后": "后", "范": "范", "余": "余", "谷": "谷", "钟": "鍾", "游": "游", "台": "台", "干": "干", "里": "里", "斗": "斗", "复": "复", "几": "几", "云": "雲", "丰": "豐", "庄": "莊"};
const S2T_RE=new RegExp(Object.keys(S2T_PHRASES).sort((a,b)=>b.length-a.length).join('|')+'|(?<=[这那哪家心村城夜屋手梦眼地田水山林河院锅嘴怀肚脑队店厂园营库包箱袋镇宫寺庙子窑洞壶碗杯桶车船海湖池井泉巷街路房楼厅床柜窗门坑圈群这])里','g');
const s2tChars=s=>{let o='';for(const ch of s)o+=S2T[ch]??ch;return o;};
const S2T_CACHE=new Map();
let S2T_FAMOUS=null;
function toHant(s){
  let out=S2T_CACHE.get(s);if(out!==undefined)return out;
  S2T_FAMOUS??=new Set(typeof HISTORICAL_ROWS!=='undefined'?HISTORICAL_ROWS.map(r=>r[1]):[]);
  if(NAME_LATIN.has(s)||S2T_FAMOUS.has(s)){out='';for(const ch of s)out+=S2T_NAME[ch]??S2T[ch]??ch;}
  else{
    out='';let last=0;
    for(const m of s.matchAll(S2T_RE)){out+=s2tChars(s.slice(last,m.index))+(m[0]==='里'?'裡':S2T_PHRASES[m[0]]);last=m.index+m[0].length;}
    out+=s2tChars(s.slice(last));
  }
  if(S2T_CACHE.size>20000)S2T_CACHE.clear();
  S2T_CACHE.set(s,out);return out;
}
// Other 15 locales extracted to /locales/<code>.js (lazy-loaded on demand)


/* ===================== presentation layer: sound, motion, interface ===================== */
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const shapes={
  star:'<path fill="currentColor" stroke="none" d="M12 1c.7 5.6 4.4 9.3 11 11-6.6 1.7-10.3 5.4-11 11-.7-5.6-4.4-9.3-11-11C7.6 10.3 11.300 6.600 12 1Z"/>',
  arrow:'<path d="M4 12h15m-5.500-5.500L19 12l-5.500 5.500"/>',
  back:'<path d="M20 12H5m5.500 5.500L5 12l5.500-5.500"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.300 9.200a2.800 2.800 0 0 1 5.500.700c0 1.900-2.800 2.200-2.800 4.100m0 2.900h.010"/>',
  book:'<rect x="4.500" y="3.500" width="15" height="17" rx="2"/><path d="M8.500 3.500v17m3-12.500h4.500m-4.500 3.500h3.500"/>',
  heart:'<path d="M20.500 8.700c0 4.300-8.500 9.800-8.500 9.800s-8.500-5.500-8.500-9.800A4.300 4.300 0 0 1 12 7.100a4.300 4.300 0 0 1 8.500 1.600Z"/>',
  sound:'<path d="M4 9.500v5h3.500l4.500 3.800V5.700L7.500 9.500H4Zm11.500 0a4 4 0 0 1 0 5m2.700-7.300a7.500 7.500 0 0 1 0 9.600"/>',
  mute:'<path d="M4 9.500v5h3.500l4.500 3.800V5.700L7.500 9.500H4Zm12 .500 4 4m0-4-4 4"/>',
  shield:'<path d="M12 3 4 6v6c0 4.5 4 7.5 8 9 4-1.5 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  file:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 10.300v5.200m0-8.100h.010"/>',
};
const icon=name=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name]}</svg>`;
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

/* ---------- sound ---------- */
let AC=null,master,verbIn,noiseBuf,tearNodes=null;
const iosAudio=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
let audioRebuildAfterReturn=false;
function resetAudioContext(){
  const previous=AC;
  if(tearNodes){try{tearNodes.src.stop();}catch{}tearNodes=null;}
  AC=null;master=null;verbIn=null;noiseBuf=null;
  voiceEnds.length=0;
  if(previous&&previous.state!=='closed'){try{previous.close().catch(()=>{});}catch{}}
}
function resumeAudioContext(){
  if(!save.sound||!AC||document.hidden||AC.state==='closed'||AC.state==='running')return;
  try{AC.resume().catch(()=>{});}catch{}
}
function audioContext(){
  if(!save.sound||document.hidden)return null;
  if(AC?.state==='closed')resetAudioContext();
  if(!AC){
    const A=window.AudioContext||window.webkitAudioContext;
    if(!A)return null;
    AC=new A();
  }
  resumeAudioContext();
  return AC;
}
function audio(){
  try{
    if(!audioContext())return null;
    if(!master){
      const comp=AC.createDynamicsCompressor();
      comp.threshold.value=-16;comp.knee.value=12;comp.ratio.value=3.5;comp.attack.value=.004;comp.release.value=.2;
      master=AC.createGain();master.gain.value=.85;master.connect(comp);comp.connect(AC.destination);
      const len=Math.floor(AC.sampleRate*2.6),ir=AC.createBuffer(2,len,AC.sampleRate);
      for(let c=0;c<2;c++){
        const d=ir.getChannelData(c);
        for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)*(i<400?i/400:1);
      }
      verbIn=AC.createConvolver();verbIn.buffer=ir;
      const wet=AC.createGain();wet.gain.value=.42;verbIn.connect(wet);wet.connect(master);
      const n=AC.sampleRate*2;noiseBuf=AC.createBuffer(1,n,AC.sampleRate);
      const nd=noiseBuf.getChannelData(0);for(let i=0;i<n;i++)nd[i]=Math.random()*2-1;
    }
    return AC;
  }catch{return null;}
}
function route(node,wet){
  node.connect(master);
  if(wet>0){const send=AC.createGain();send.gain.value=wet;node.connect(send);send.connect(verbIn);}
}
function shape(gain,t,attack,decay,volume){
  gain.gain.setValueAtTime(.0001,t);
  gain.gain.exponentialRampToValueAtTime(Math.max(.0002,volume),t+attack);
  gain.gain.exponentialRampToValueAtTime(.0001,t+attack+decay);
}
// Phones choke when hundreds of voices sound at once (UR ceremonies used to start ~670), so bells keep to a budget:
// partials above hearing or too quiet to notice are skipped, and when many voices are already ringing only the fundamental plays.
const voiceEnds=[];
function voicesAt(t){while(voiceEnds.length&&voiceEnds[0]<t)voiceEnds.shift();return voiceEnds.length;}
function addVoice(end){let i=voiceEnds.length;while(i&&voiceEnds[i-1]>end)i--;voiceEnds.splice(i,0,end);}
function bell(freq,t,decay,volume,wet=.55){
  const busy=voicesAt(t);
  if(busy>=110&&volume<.06)return;
  for(const [ratio,level] of busy>=60?[[1,1]]:[[1,1],[2.76,.26],[5.4,.1]]){
    if(freq*ratio>15000||volume*level<.003)continue;
    addVoice(t+decay+.1);
    const osc=AC.createOscillator(),gain=AC.createGain();
    osc.type='sine';osc.frequency.value=freq*ratio;
    shape(gain,t,.004,decay/Math.sqrt(ratio),volume*level);
    osc.connect(gain);route(gain,wet);osc.start(t);osc.stop(t+decay+.1);
  }
}
function pad(freqs,t,duration,volume){
  const filter=AC.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1500;
  const gain=AC.createGain();
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+duration*.3);gain.gain.linearRampToValueAtTime(0,t+duration);
  filter.connect(gain);route(gain,.7);
  for(const f of freqs)for(const cents of [-7,7]){
    const osc=AC.createOscillator();osc.type='triangle';osc.frequency.value=f;osc.detune.value=cents;
    osc.connect(filter);osc.start(t);osc.stop(t+duration+.05);
  }
}
function hiss(t,duration,volume,{type='bandpass',f0=2000,f1=f0,q=1,attack=.008,wet=.12}={}){
  const src=AC.createBufferSource(),filter=AC.createBiquadFilter(),gain=AC.createGain();
  src.buffer=noiseBuf;filter.type=type;filter.Q.value=q;
  filter.frequency.setValueAtTime(f0,t);filter.frequency.exponentialRampToValueAtTime(f1,t+duration);
  shape(gain,t,attack,Math.max(.01,duration-attack),volume);
  src.connect(filter);filter.connect(gain);route(gain,wet);
  src.start(t,Math.random()*1.2,duration+.1);
}
function thump(t,f0,f1,duration,volume){
  const osc=AC.createOscillator(),gain=AC.createGain();
  osc.type='sine';osc.frequency.setValueAtTime(f0,t);osc.frequency.exponentialRampToValueAtTime(f1,t+duration);
  shape(gain,t,.006,duration,volume);osc.connect(gain);gain.connect(master);osc.start(t);osc.stop(t+duration+.1);
}
function tone(type,f0,f1,t,duration,volume,wet=.2,attack=.01){
  const osc=AC.createOscillator(),gain=AC.createGain(),filter=AC.createBiquadFilter();
  osc.type=type;osc.frequency.setValueAtTime(f0,t);osc.frequency.exponentialRampToValueAtTime(f1,t+duration);
  filter.type='lowpass';filter.frequency.setValueAtTime(Math.max(f0,f1)*3,t);
  shape(gain,t,attack,Math.max(.02,duration-attack),volume);osc.connect(filter);filter.connect(gain);route(gain,wet);osc.start(t);osc.stop(t+duration+.1);
}
const NOTE={D2:73.42,A2:110,D3:146.83,A3:220,D4:293.66,E4:329.63,Fs4:369.99,A4:440,Cs5:554.37,D5:587.33,E5:659.25,Fs5:739.99,A5:880,Cs6:1108.73,D6:1174.66,E6:1318.51,Fs6:1479.98,A6:1760,D7:2349.32};
function sfx(kind,tier=0){try{playSoundEffect(kind,tier);}catch(e){console.warn('Sound effect interrupted',e);}}
function binderSound(kind){
  if(!save.sound)return;
  if(master&&AC?.state!=='closed'){sfx(kind);return;}
  requestAnimationFrame(()=>setTimeout(()=>sfx(kind),0));
}
function playSoundEffect(kind,tier=0){
  if(!audio())return;
  try{
    const t=AC.currentTime+.015,arp=(notes,step,volume,decay)=>notes.forEach((n,i)=>bell(NOTE[n],t+i*step,decay,volume*(1-i*.04)));
    if(kind==='tick'){bell(1568,t,.07,.05,.2);hiss(t,.03,.03,{type:'highpass',f0:5000});}
    else if(kind==='fav'){bell(NOTE.D6,t,.3,.07);bell(NOTE.A6,t+.09,.45,.07);}
    else if(kind==='claim'){ // a pack lands in your hands: a soft thud, a paper swish, three bright rising bells
      thump(t,170,70,.22,.42);hiss(t,.2,.09,{f0:900,f1:5200,q:.8});
      bell(NOTE.A5,t+.05,.28,.11);bell(NOTE.D6,t+.14,.34,.11);bell(NOTE.Fs6,t+.23,.7,.12);bell(NOTE.A6,t+.25,.9,.06);
    }
    else if(kind==='cell'){const step=[0,2,4,7,9,12,14,16,19,21][tier%10];bell(880*Math.pow(2,step/12),t,.22,.032);bell(1760*Math.pow(2,step/12),t,.12,.01);}
    else if(kind==='levelParty'){ // the level-up window: a little triumphant tune over two chords, with sparkles
      thump(t,140,50,.4,.4);thump(t+.98,150,46,.6,.5);
      pad([NOTE.D4,NOTE.A4,NOTE.Fs5],t,1,.045);pad([NOTE.A3,NOTE.E4,NOTE.Cs5],t+.5,.5,.04);pad([NOTE.D4,NOTE.A4,NOTE.D5,NOTE.Fs5],t+.98,1.8,.055);
      [['A5',0,.22],['A5',.13,.22],['D6',.26,.5],['Fs6',.52,.24],['E6',.65,.24],['Fs6',.78,.3],['A6',.98,1.5],['D7',1.1,1.6]].forEach(([n,at,len],i)=>bell(NOTE[n],t+at,len,i>=6?.1:.085));
      hiss(t+.7,.4,.05,{type:'highpass',f0:2500,f1:9000,attack:.25});
      for(let i=0;i<12;i++)bell(NOTE[['A6','D7','Fs6','E6'][i%4]]*(i%3?1:2),t+1.05+i*.06+Math.random()*.03,.5,.02);
    }
    else if(kind==='levelUp'){ // a bright rising fanfare: a thump, a swell, and bells climbing an octave and a half
      thump(t,150,48,.5,.5);hiss(t,.5,.05,{type:'highpass',f0:1800,f1:9000,attack:.3});
      pad([NOTE.D4,NOTE.A4,NOTE.D5,NOTE.Fs5],t,1.5,.05);
      ['D5','Fs5','A5','D6','Fs6','A6','D7'].forEach((n,i)=>bell(NOTE[n],t+i*.07,i===6?1.3:.45,.085-i*.004));
      bell(NOTE.D6,t+.62,1.4,.07);bell(NOTE.A6,t+.62,1.4,.06);
    }
    else if(kind==='unfav')bell(NOTE.A5,t,.16,.04,.3);
    else if(kind==='sheet'){hiss(t,.14,.05,{type:'lowpass',f0:900,f1:300});bell(NOTE.A5,t,.22,.03);}
    else if(kind==='nav')hiss(t,.13,.04,{f0:700,f1:1700,q:.7});
    else if(kind==='tear'){
      hiss(t,.72,.2,{f0:1100,f1:3600,q:1.1,attack:.05});
      for(let i=0;i<24;i++)hiss(t+Math.pow(i/24,.85)*.7,.035,.1+Math.random()*.12,{f0:2500+Math.random()*4000,q:3});
      thump(t,160,90,.12,.08);
    }else if(kind==='burst'){
      thump(t,120,36,.55,.5);
      hiss(t,.5,.2,{type:'highpass',f0:400,f1:7000,attack:.03,wet:.4});
      hiss(t,.26,.18,{type:'lowpass',f0:3000,f1:200});
      for(let i=0;i<4+tier*3;i++)bell(2200+Math.random()*3200,t+.04+Math.random()*.4,.4,.018);
    }else if(kind==='flip'){
      hiss(t,.22,.08,{f0:500,f1:2200,q:.8,attack:.07});hiss(t+.34,.22,.06,{f0:2400,f1:600,q:.8,attack:.04});
    }else if(kind==='pop'){
      hiss(t,.09,.14,{type:'lowpass',f0:5200,f1:700});thump(t,220,90,.09,.14);
    }else if(kind==='rise'){
      hiss(t,.6,.1,{f0:500,f1:5200,q:1.2,attack:.4,wet:.3});
      ['D5','Fs5','A5','D6'].forEach((n,i)=>bell(NOTE[n],t+i*.11,.5,.045));
    }else if(kind==='charge'){
      tone('sawtooth',82,660,t,.72,.11,.3,.5);tone('sine',164,1320,t,.72,.07,.4,.55);
      hiss(t,.72,.14,{type:'highpass',f0:900,f1:8000,attack:.6,wet:.4});
      for(let i=0;i<9;i++)bell(700+i*190,t+.08+i*.07,.2,.02+.004*i);
    }else if(kind==='impact'){
      thump(t,150,30,tier>=4?1.4:1,tier>=4?.75:.6);
      hiss(t,.4,.28,{type:'lowpass',f0:7000,f1:160,wet:.5});hiss(t,.7,.1,{type:'highpass',f0:3000,f1:9000,attack:.02,wet:.7});
      for(const n of ['D3','A3','D4'])bell(NOTE[n],t,1.6,.07,.7);
    }else if(kind==='bloop'){
      const f=[392,466,523,587,698][Math.floor(Math.random()*5)]*(1+tier*.05);
      tone('sine',f,f*1.9,t,.16,.055,.4,.01);
    }else if(kind==='swell'){
      hiss(t,1.4,.07+tier*.01,{type:'bandpass',f0:280,f1:1900,q:.6,attack:1,wet:.7});
      pad([NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4],t,1.8,.028);
    }else if(kind==='urIntro'){
      hiss(t,.42,.22,{type:'highpass',f0:1500,f1:9000,attack:.38,wet:.5});
      tone('sine',110,440,t,.4,.06,.4,.3);
      thump(t+.36,120,40,1.4,.32);
      hiss(t+.36,1.2,.1,{type:'bandpass',f0:400,f1:2200,q:.6,attack:.5,wet:.7});
      pad([NOTE.D2,NOTE.A2,NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4,NOTE.A4],t+.36,2.4,.05);
      for(const n of ['D5','Fs5','A5','D6','Fs6'])bell(NOTE[n],t+.36,2.4,.05,.9);
      const run=['D5','E5','Fs5','A5','Cs6','D6','E6','Fs6','A6','D7'];
      run.forEach((n,i)=>bell(NOTE[n],t+.62+i*.052,.5,.04));
      run.slice().reverse().forEach((n,i)=>bell(NOTE[n],t+1.24+i*.052,.5,.035));
      hiss(t+1.5,.6,.16,{type:'highpass',f0:1200,f1:9500,attack:.52,wet:.5});
    }else if(kind==='roll'){ // timpani roll that swells into a hit
      for(let i=0;i<22;i++){const k=i/21;thump(t+Math.pow(k,.8)*1.5,95+k*30,48,.16,.07+k*.2);}
      hiss(t,1.6,.08,{type:'bandpass',f0:300,f1:1600,q:.7,attack:1.4,wet:.4});
      tone('sine',55,110,t,1.6,.05,.3,1.2);
    }else if(kind==='urBuild'){ // waves rolling in, each one higher and closer than the last
      const waves=[0,.75,1.35,1.8],runs=[['D4','Fs4','A4','D5'],['Fs4','A4','D5','Fs5','A5'],['A4','D5','Fs5','A5','D6','Fs6'],['D5','Fs5','A5','D6','Fs6','A6','D7']];
      waves.forEach((w,k)=>{
        hiss(t+w,.9,.1+k*.05,{type:'bandpass',f0:300,f1:2600+k*1200,q:.6,attack:.5,wet:.7});
        thump(t+w+.45,90+k*10,40,.9,.35+k*.18);
        pad([NOTE.D2*(k>1?1:2),NOTE.A2,NOTE.D3,NOTE.Fs4].slice(0,2+k),t+w,1.4,.03+k*.012);
        runs[k].forEach((n,i)=>bell(NOTE[n],t+w+.05+i*(.07-k*.01),.9,.05+k*.008,.8));
      });
      hiss(t,2,.12,{type:'highpass',f0:800,f1:9000,attack:1.8,wet:.6});
      tone('sine',73.4,146.8,t,2,.07,.4,1.7);
    }else if(kind==='urDrop'){ // the crest: the whole chord at once, a waterfall of bells, then waves of runs under the reveal
      thump(t,90,30,1.8,1.5);thump(t+.02,60,28,1.6,.9);
      hiss(t,2.4,.26,{type:'lowpass',f0:9000,f1:300,wet:.7});hiss(t,1.8,.1,{type:'highpass',f0:5000,f1:9500,attack:.02,wet:.8});
      pad([NOTE.D2,NOTE.A2,NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4,NOTE.A4,NOTE.Cs5,NOTE.E5],t,6,.07);
      for(const n of ['D5','Fs5','A5','D6','Fs6','A6'])bell(NOTE[n],t,3.2,.06,.9);
      const fall=['D7','A6','Fs6','E6','D6','Cs6','A5','Fs5','E5','D5'];
      fall.forEach((n,i)=>bell(NOTE[n],t+.15+i*.06,1.2,.045,.9));
      const up=['D5','E5','Fs5','A5','Cs6','D6','E6','Fs6','A6','D7'];
      for(let wave=0;wave<4;wave++){const at=t+.9+wave*.95;
        hiss(at,.95,.07+wave*.015,{type:'bandpass',f0:400,f1:3600,q:.6,attack:.45,wet:.7});
        up.forEach((n,i)=>bell(NOTE[n],at+i*.045,.7,.034+wave*.004,.85));
        up.slice().reverse().forEach((n,i)=>bell(NOTE[n],at+.5+i*.04,.6,.026,.85));
        thump(at+.42,100,42,.7,.35);
      }
      pad([NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4,NOTE.A4],t+2,3.6,.04);
    }else if(kind==='urShimmer'){ // the holographic skin breaking up
      for(let i=0;i<40;i++)bell(3000+Math.random()*5000,t+Math.random()*1.3,.25,.012,.9);
      hiss(t,1.3,.08,{type:'highpass',f0:4000,f1:9000,attack:.3,wet:.7});
    }else if(kind==='urLand'){
      thump(t,110,36,1.2,1);hiss(t,1.6,.14,{type:'highpass',f0:6000,f1:9500,attack:.01,wet:.8});
      for(const n of ['D5','Fs5','A5','D6','A6'])bell(NOTE[n],t,2.6,.045,.9);
      pad([NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4,NOTE.A4,NOTE.Cs5],t,3.2,.045);
    }else if(kind==='reveal'){
      if(tier===0){bell(NOTE.A5,t,.32,.05,.25);hiss(t,.05,.03,{type:'highpass',f0:4000});}
      else if(tier===1){arp(['D5','Fs5','A5','D6'],.085,.08,1.1);}
      else if(tier===2){
        thump(t,110,45,.5,.3);pad([NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4],t,2.6,.04);arp(['D5','Fs5','A5','D6','Fs6','A6'],.07,.085,1.5);
        for(const n of ['D6','Fs6'])bell(NOTE[n],t+.5,1.8,.04,.8);
      }else{
        const grand=tier===4;
        pad(grand?[NOTE.D2,NOTE.D3,NOTE.A3,NOTE.D4,NOTE.E4,NOTE.Fs4,NOTE.A4,NOTE.Cs5]:[NOTE.D3,NOTE.A3,NOTE.D4,NOTE.Fs4,NOTE.A4],t,grand?5.2:3.6,.045);
        arp(grand?['D5','E5','Fs5','A5','Cs6','D6','Fs6','A6','D7']:['D5','Fs5','A5','Cs6','E6','A6'],grand?.058:.068,.08,1.7);
        const chordAt=t+(grand?.6:.48);
        for(const n of ['D6','Fs6','A6'])bell(NOTE[n],chordAt,2.4,.055,.85);
        if(grand)for(const n of ['E6','A6','D7'])bell(NOTE[n],chordAt+.55,2.6,.045,.9);
        hiss(t+.1,grand?3:1.8,.035,{type:'highpass',f0:6000,f1:9000,attack:.4,wet:.6});
        const high=['A5','Cs6','D6','E6','Fs6','A6','D7'];
        for(let i=0;i<(grand?26:9);i++)bell(NOTE[high[Math.floor(Math.random()*high.length)]]*(Math.random()<.3?2:1),t+.8+Math.random()*(grand?3.4:1.8),.7,.022,.9);
      }
    }
  }catch{}
}
function tearStart(){
  if(!audio()||tearNodes)return;
  try{
    const src=AC.createBufferSource(),filter=AC.createBiquadFilter(),gain=AC.createGain();
    src.buffer=noiseBuf;src.loop=true;filter.type='bandpass';filter.frequency.value=1800;filter.Q.value=1.2;gain.gain.value=0;
    src.connect(filter);filter.connect(gain);gain.connect(master);src.start();
    tearNodes={src,filter,gain};
  }catch{}
}
function tearDrive(speed,p){
  if(!tearNodes)return;
  try{
    const t=AC.currentTime,{gain,filter}=tearNodes;
    gain.gain.cancelScheduledValues(t);
    gain.gain.setTargetAtTime(Math.min(.32,speed*7),t,.015);
    gain.gain.setTargetAtTime(0,t+.07,.05);
    filter.frequency.setTargetAtTime(1500+p*2600,t,.03);
    if(speed>.004&&Math.random()<.55)hiss(t,.03,.07+Math.random()*.08,{f0:2800+Math.random()*3600,q:3});
  }catch{}
}
function tearStop(){
  if(!tearNodes)return;
  const {src,gain}=tearNodes;tearNodes=null;
  try{gain.gain.cancelScheduledValues(AC.currentTime);gain.gain.setTargetAtTime(0,AC.currentTime,.04);src.stop(AC.currentTime+.3);}catch{}
}

/* Recover Web Audio after a tab/app switch, phone lock, or audio interruption. */
function onAudioForeground(){
  if(!document.hidden&&save.sound)resumeAudioContext();
}
function onAudioGesture(event){
  if(!event.isTrusted||!save.sound||document.hidden)return;
  if(audioRebuildAfterReturn){
    audioRebuildAfterReturn=false;
    if(AC)resetAudioContext();
  }
  if(event.target.closest?.('#binderButton,#binderView')||(screen==='result'&&resultSource==='binder')){
    // Unlock during the gesture. Build the audio graph after the collection UI renders.
    try{audioContext();}catch{}
    return;
  }
  audio();
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    if(iosAudio&&AC)audioRebuildAfterReturn=true;
    tearStop();
  }else onAudioForeground();
});
window.addEventListener('pagehide',()=>{if(iosAudio&&AC)audioRebuildAfterReturn=true;});
window.addEventListener('pageshow',onAudioForeground);
window.addEventListener('focus',onAudioForeground);
// Capture before the game's sound handlers. Touch-end is important for iOS user activation.
for(const event of ['pointerdown','touchend','keydown']){
  document.addEventListener(event,onAudioGesture,{capture:true,passive:true});
}

/* ---------- starfield ---------- */
const sky=byId('sky'),skyCtx=sky.getContext('2d');
let stars=[],skyDpr=1,meteor=null,nextMeteor=5000;
function sizeSky(){
  skyDpr=Math.min(window.devicePixelRatio||1,2);
  sky.width=Math.round(innerWidth*skyDpr);sky.height=Math.round(innerHeight*skyDpr);
  const rng=randomFor(1000,0x57a2),count=Math.min(280,Math.round(innerWidth*innerHeight/2400));
  stars=Array.from({length:count},()=>{
    const depth=rng();
    return {x:rng(),y:rng(),r:(.35+depth*depth*1.15)*skyDpr,a:.18+depth*.7,speed:.4+rng()*1.6,phase:rng()*TAU,warm:rng()<.22};
  });
  drawSky(performance.now());
}
function drawSky(now){
  const w=sky.width,h=sky.height,t=now/1000;
  skyCtx.clearRect(0,0,w,h);
  for(const s of stars){
    const twinkle=motion.matches?1:.62+.38*Math.sin(t*s.speed+s.phase);
    skyCtx.globalAlpha=s.a*twinkle;
    skyCtx.fillStyle=s.warm?'#ffe9c4':'#dfe4ff';
    const y=((s.y+t*.0016*s.r/skyDpr)%1)*h;
    skyCtx.beginPath();skyCtx.arc(s.x*w,y,s.r,0,TAU);skyCtx.fill();
  }
  if(meteor){
    const p=(now-meteor.start)/meteor.span;
    if(p>=1)meteor=null;
    else{
      const x=meteor.x+meteor.dx*p,y=meteor.y+meteor.dy*p,tail=.16;
      const g=skyCtx.createLinearGradient(x,y,x-meteor.dx*tail,y-meteor.dy*tail);
      g.addColorStop(0,`rgba(255,246,222,${Math.sin(p*Math.PI)*.9})`);g.addColorStop(1,'rgba(255,246,222,0)');
      skyCtx.globalAlpha=1;skyCtx.strokeStyle=g;skyCtx.lineWidth=1.2*skyDpr;skyCtx.lineCap='round';
      skyCtx.beginPath();skyCtx.moveTo(x,y);skyCtx.lineTo(x-meteor.dx*tail,y-meteor.dy*tail);skyCtx.stroke();
    }
  }
  skyCtx.globalAlpha=1;
}
let skyFrame=0;
function skyLoop(now){
  if(++skyFrame%2===0){
    if(!meteor&&now>nextMeteor){
      meteor={start:now,span:900,x:(.15+Math.random()*.7)*sky.width,y:Math.random()*.3*sky.height,dx:(.25+Math.random()*.2)*sky.width*(Math.random()<.5?-1:1),dy:.22*sky.height};
      nextMeteor=now+6000+Math.random()*9000;
    }
    drawSky(now);
  }
}

/* ---------- particles ---------- */
const fx=byId('fx'),fxCtx=fx.getContext('2d'),flash=byId('flash');
const TIER_COLORS=[['#a9b6cc','#c9d3e3','#8e9bb3'],['#2f7bff','#6fb0ff','#1d5fe0'],['#8b4dff','#b98cff','#ff6fd0','#6a35e0'],['#ff9f0a','#ffc93c','#ff7a1a','#ffd978'],['#ff3d7f','#ff9f0a','#ffd60a','#22d39a','#2f9bff','#a855f7']];
let fxDpr=1,particles=[],rings=[],fxRunning=false,fxLast=0,fxRaf=0;
const sprites=new Map();
function sprite(color){
  let c=sprites.get(color);
  if(!c){
    c=document.createElement('canvas');c.width=c.height=64;
    const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'#ffffff');g.addColorStop(.2,color);g.addColorStop(.42,rgba(color,.55));g.addColorStop(1,rgba(color,0));
    x.fillStyle=g;x.fillRect(0,0,64,64);sprites.set(color,c);
  }
  return c;
}
function sizeFx(){fxDpr=renderDpr();const w=Math.max(1,Math.round(innerWidth*fxDpr)),h=Math.max(1,Math.round(innerHeight*fxDpr));if(fx.width!==w||fx.height!==h){fx.width=w;fx.height=h;}}
function clearFxSurface(){fxCtx.setTransform(1,0,0,1,0,0);fxCtx.globalAlpha=1;fxCtx.globalCompositeOperation='source-over';fxCtx.clearRect(0,0,fx.width,fx.height);}
function clearTransientFx(){particles.length=0;rings.length=0;bubbles.length=0;bands.length=0;flyers.length=0;clearFxSurface();flash.classList.remove('go');if(!fxHooks.length){if(fxRaf)cancelAnimationFrame(fxRaf);fxRaf=0;fxRunning=false;fx.hidden=true;}}
function clearMouthFx(){motes.length=0;pack3d.mouthDirty=false;const c=byId('ribbons'),ctx=c.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.clearRect(0,0,c.width,c.height);c.width=c.height=1;}
let chestEffectOwner=null;
function emit(x,y,count,{colors,angle=-Math.PI/2,spread=Math.PI,speed=[80,400],life=[.5,1.2],size=[1.5,4],gravity=420,drag=2,delay=0,jitter=0,confetti=false}){
  if(motion.matches||document.hidden)return;
  if(mobileRender)count=Math.ceil(count*.60);
  for(let i=0;i<count;i++){
    const a=angle+(Math.random()-.5)*spread,v=speed[0]+Math.random()*(speed[1]-speed[0]);
    particles.push({x:x+(Math.random()-.5)*jitter,y:y+(Math.random()-.5)*jitter*.3,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:-delay-Math.random()*.08,
      life:life[0]+Math.random()*(life[1]-life[0]),size:size[0]+Math.random()*(size[1]-size[0]),gravity,drag,color:colors[Math.floor(Math.random()*colors.length)],spin:Math.random()*TAU,star:Math.random()<.22,confetti,owner:chestEffectOwner,turn:(Math.random()-.5)*14,flip:6+Math.random()*10});
  }
  const cap=mobileRender?240:600;if(particles.length>cap)particles.splice(0,particles.length-cap);
  startFx();
}
let bubbles=[],bands=[],flyers=[],fxHooks=[];
function startFx(){if(!fxRunning){fxRunning=true;fxLast=performance.now();sizeFx();fx.hidden=false;fxRaf=requestAnimationFrame(fxLoop);}}
function ring(x,y,color,radius,span,delay=0){
  if(motion.matches)return;
  rings.push({x,y,color,radius,span,age:-delay,owner:chestEffectOwner});if(rings.length>(mobileRender?12:32))rings.shift();startFx();
}
function ripples(x,y,colors,count,radius,span=1.6,gap=.28){for(let i=0;i<count;i++)ring(x,y,colors[i%colors.length],radius*(1-i*.07),span,i*gap);}
function bubble(x,y,count,{colors,spreadX=60,spreadY=16,size=[3,10],rise=[30,90],life=[1.8,3.2],window=.8}={}){
  if(motion.matches)return;
  for(let i=0;i<count;i++)bubbles.push({x:x+(Math.random()-.5)*2*spreadX,y:y+(Math.random()-.5)*2*spreadY,r:size[0]+Math.random()*(size[1]-size[0]),vy:-(rise[0]+Math.random()*(rise[1]-rise[0])),amp:3+Math.random()*9,freq:.8+Math.random()*1.4,phase:Math.random()*TAU,age:-Math.random()*window,life:life[0]+Math.random()*(life[1]-life[0]),color:colors[Math.floor(Math.random()*colors.length)]});
  const cap=mobileRender?55:130;if(bubbles.length>cap)bubbles.splice(0,bubbles.length-cap);
  startFx();
}
function band(colors,{duration=1.4,thick=.5,amp=16,alpha=.8,delay=0}={}){
  if(motion.matches)return;
  bands.push({colors,duration,thick,amp,alpha,age:-delay,phase:Math.random()*TAU});if(bands.length>(mobileRender?2:4))bands.shift();startFx();
}
function mote(x,y,r,color,alpha,star){
  if(!Number.isFinite(x)||!Number.isFinite(y)||!Number.isFinite(r)||!Number.isFinite(alpha)||r<=0||alpha<=0)return;
  fxCtx.globalAlpha=Math.min(1,alpha);fxCtx.fillStyle=color;fxCtx.beginPath();
  if(star){const k=r*2.2;fxCtx.moveTo(x,y-k);fxCtx.quadraticCurveTo(x,y,x+k,y);fxCtx.quadraticCurveTo(x,y,x,y+k);fxCtx.quadraticCurveTo(x,y,x-k,y);fxCtx.quadraticCurveTo(x,y,x,y-k);}
  else fxCtx.arc(x,y,r,0,TAU);
  fxCtx.fill();
}
const easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function fxLoop(now){
  fxRaf=0;
  if(mobileRender&&now-fxLast<30&&!document.hidden){fxRaf=requestAnimationFrame(fxLoop);return;}
  const ageDt=Math.max(0,(now-fxLast)/1000),dt=Math.min(.05,ageDt);fxLast=now;
  const w=innerWidth,h=innerHeight,t=now/1000;
  clearFxSurface();fxCtx.setTransform(fxDpr,0,0,fxDpr,0,0);
  bands=bands.filter(b=>(b.age+=ageDt)<b.duration);
  for(const b of bands){
    if(b.age<0)continue;
    const u=easeInOut(b.age/b.duration),th=b.thick*h,lead=h+b.amp*2-u*(h+th+b.amp*4);
    const lead_y=x=>lead+b.amp*Math.sin(x*.012+t*2.2+b.phase)+b.amp*.45*Math.sin(x*.031-t*3.1+b.phase*2);
    const trail_y=x=>lead+th+b.amp*Math.sin(x*.014-t*2+b.phase+1.3)+b.amp*.4*Math.sin(x*.027+t*2.6);
    const g=fxCtx.createLinearGradient(0,lead,0,lead+th);
    g.addColorStop(0,rgba(b.colors[0],0));
    b.colors.forEach((c,i)=>g.addColorStop(.2+.6*i/Math.max(1,b.colors.length-1),c));
    g.addColorStop(1,rgba(b.colors[b.colors.length-1],0));
    fxCtx.globalAlpha=b.alpha;fxCtx.fillStyle=g;fxCtx.beginPath();
    for(let x=0;x<=w+8;x+=8)fxCtx.lineTo(x,lead_y(x));
    for(let x=Math.ceil((w+8)/8)*8;x>=0;x-=8)fxCtx.lineTo(x,trail_y(x));
    fxCtx.closePath();fxCtx.fill();
  }
  rings=rings.filter(r=>(r.age+=ageDt)<r.span);
  for(const r of rings){
    if(r.age<0)continue;
    const p=r.age/r.span,e=1-Math.pow(1-p,4),a=Math.pow(1-p,1.5);
    fxCtx.strokeStyle=r.color;
    fxCtx.globalAlpha=a*.5;fxCtx.lineWidth=1.2;fxCtx.beginPath();fxCtx.arc(r.x,r.y,r.radius*e,0,TAU);fxCtx.stroke();
  }
  bubbles=bubbles.filter(b=>(b.age+=ageDt)<b.life);
  for(const b of bubbles){
    if(b.age<0)continue;
    const q=b.age/b.life,y=b.y+b.vy*b.age,x=b.x+Math.sin(b.age*b.freq*Math.PI+b.phase)*b.amp;
    const pop=q>.86?(q-.86)/.14:0,r=b.r*Math.min(1,b.age*3)*(1+pop*.45),a=(q<.12?q/.12:1)*(1-pop);
    if(r<=.2)continue;
    mote(x,y,Math.min(r,4.2),b.color,a*.9,b.r>7.5);
  }
  particles=particles.filter(p=>(p.age+=ageDt)<p.life);
  for(const p of particles){
    if(p.age<0)continue;
    const damp=Math.exp(-p.drag*dt);
    p.vx*=damp;p.vy=p.vy*damp+p.gravity*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const t2=p.age/p.life,fade=t2<.15?t2/.15:Math.pow(1-t2,1.3),flicker=.8+.2*Math.sin(p.age*9+p.spin);
    mote(p.x,p.y,p.size*(1.15-.45*t2),p.color,fade*flicker,p.star);
  }
  flyers=flyers.filter(f=>(f.age+=ageDt)<f.life);
  for(const f of flyers){ // the same motes, flown along a spiral to a target
    if(f.age<0)continue;
    const k=f.age/f.life,e=k*k*(3-2*k),r=f.rad*Math.sin(Math.PI*k)*(1-k*.4),a=f.phase+f.turn*TAU*e;
    mote(f.sx*(1-e)+f.tx*e+Math.cos(a)*r,f.sy*(1-e)+f.ty*e+Math.sin(a)*r*.7,f.size*(1.2-.45*k),f.color,Math.min(1,k*6)*(k>.9?(1-k)*10:1)*(.8+.2*Math.sin(f.age*9+f.phase)),f.star);
  }
  fxHooks=fxHooks.filter(hook=>{try{return hook(dt)!==false;}catch(e){console.warn('Effect interrupted',e);recoverChargeFx();return false;}});
  fxCtx.globalAlpha=1;
  if(particles.length||rings.length||bubbles.length||bands.length||flyers.length||fxHooks.length)fxRaf=requestAnimationFrame(fxLoop);
  else{fxRunning=false;clearFxSurface();fx.hidden=true;}
}
const DOT_COLORS=MOUTH_COLORS;
function floatDots(x,y,tier,count,spread){emit(x,y,count,{colors:DOT_COLORS[tier],spread:TAU,speed:[20,140],life:[1.4,3],size:[1.4,3.8],gravity:-34,drag:1.4,jitter:spread});}
function burstFx(rect,tier){
  const x=rect.x+rect.width*.5,y=rect.y+rect.height*.14;
  flash.className='flash '+RARITIES[tier].key;void flash.offsetWidth;flash.classList.add('go');
  ripples(x,y,TIER_COLORS[tier],2+Math.min(tier,2),Math.max(innerWidth,innerHeight)*(.3+tier*.08),1.4,.22);
  emit(x,y,30+tier*22,{colors:DOT_COLORS[tier],spread:2.2,speed:[90,420+tier*60],life:[.8,1.6+tier*.2],size:[1.2,3.4],gravity:-40,drag:2.2,jitter:rect.width*.6});
}
const dim=byId('dim'),urSplash=byId('urSplash'),frame=byId('frame'),rays=byId('rays'),beat=byId('beat');
function dimTo(value){dim.style.opacity=String(value);}
function endCeremony(){
  revealTimers.forEach(clearTimeout);revealTimers=[];ctaRow?.classList.remove('waiting');
  clearTransientFx();dimTo(0);urSplash.classList.remove('go');rays.classList.remove('go');beat.classList.remove('go');card?.classList.remove('foil','dissolve');
}
function cardCenter(){const r=card.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r];}
const ctaRow=document.querySelector('.cta-row');
const REVEAL_DONE=[650,1250,2600,4700,7000];
function ceremony(person){
  const tier=person.tier,colors=TIER_COLORS[tier],at=(ms,run)=>revealTimers.push(setTimeout(run,ms));
  at(REVEAL_DONE[tier],()=>{ctaRow.classList.remove('waiting');if(!revealQueue.length){checkTrophies();window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:false}}));}});
  const present=()=>{
    cardStage.classList.remove('stack-pending');
    cardStage.classList.add('lit');
    card.classList.remove('hold');
    card.classList.add('reveal-'+tier);
  };
  const big=Math.max(innerWidth,innerHeight);
  if(tier===0){present();sfx('reveal',0);return;}
  if(tier===1){
    present();sfx('flip');
    at(620,()=>{sfx('reveal',1);const [x,y,r]=cardCenter();ripples(x,y,colors,2,big*.55,1.7,.32);floatDots(x,y,1,24,r.width*.8);});
    return;
  }
  const rise=(bandColors,soft)=>{ // the old SSR build-up, now used for SR
    dimTo(.5);sfx('swell',tier);
    band(bandColors[0],{duration:1.7,thick:.45,amp:18,alpha:.55});
    band(bandColors[1],{duration:1.9,thick:.28,amp:12,alpha:.42,delay:.2});
    bubble(innerWidth/2,innerHeight+10,30,{colors,spreadX:innerWidth*.5,size:[3,12],rise:[120,260],life:[2,3.2],window:1.2});
    at(700,()=>{present();sfx('flip');});
    at(2000,()=>{sfx('reveal',soft?2:3);const [x,y,r]=cardCenter();ripples(x,y,colors,4,big*.85,2.1,.3);bubble(x,r.bottom-10,22,{colors,spreadX:r.width*.7,size:[2,6],rise:[40,130],window:1.6});floatDots(x,y,tier,70,r.width*1.2);});
    for(const d of [2100,2300,2520,2800,3080])at(d,()=>sfx('bloop',tier));
    at(5400,()=>dimTo(0));
  };
  if(tier===2){rise([['#efe4ff','#b98cff','#8b4dff','#efe4ff'],['#fbf6ff','#d9c2ff','#fbf6ff']],true);return;}
  const splash=(text,cls)=>{urSplash.querySelector('b').textContent=text;urSplash.className='ur-splash '+cls;void urSplash.offsetWidth;at(380,()=>urSplash.classList.add('go'));};
  if(tier===3){ // the old UR ceremony, in gold
    dimTo(.7);sfx('urIntro');
    const gold=['#fff1cc','#ffd36b','#f5a623','#ff7a1a','#ffd36b','#fff1cc'];
    band(gold,{duration:2.7,thick:1.35,amp:26,alpha:.86});
    band(gold.slice().reverse(),{duration:2.9,thick:.6,amp:18,alpha:.45,delay:.25});
    bubble(innerWidth/2,innerHeight+10,60,{colors,spreadX:innerWidth*.55,size:[4,16],rise:[140,320],life:[2.2,3.4],window:2});
    splash('SSR','ssr');
    at(2600,()=>{present();sfx('flip');});
    at(4100,()=>{sfx('reveal',4);const [x,y,r]=cardCenter();ripples(x,y,colors,6,big,2.5,.26);bubble(x,r.bottom,22,{colors,spreadX:r.width*.8,size:[2,6],rise:[40,150],window:2});floatDots(x,y,3,80,r.width*1.4);});
    for(const d of [4200,4380,4560,4820,5100,5440])at(d,()=>sfx('bloop',3));
    at(5600,()=>{const end=performance.now()+2400;const drift=()=>{if(performance.now()>end||screen!=='result')return;floatDots(Math.random()*innerWidth,innerHeight*(.3+Math.random()*.6),3,2,40);revealTimers.push(setTimeout(drift,140));};drift();});
    at(8400,()=>dimTo(0));
    return;
  }
  // UR: a beat builds (light pulses on every kick), drops into the UR mark, then the card arrives sheathed in holographic foil that breaks into light
  dimTo(.9);sfx('urBuild');
  const holo=['#e8437f','#f08a2c','#e8c22a','#2fc08c','#3b82f6','#8b5cf6','#e8437f'];
  rays.classList.remove('go');void rays.offsetWidth;rays.classList.add('go');
  const cx=innerWidth/2,cy=innerHeight*.45,pulse=(k,scale)=>{ripples(cx,cy,[holo[k%6]],1,big*scale,.9,0);beat.classList.remove('go');void beat.offsetWidth;beat.classList.add('go');};
  [0,750,1350,1800].forEach((d,i)=>at(d+450,()=>pulse(i,.35+i*.1)));
  for(let i=0;i<8;i++)at(1000+Math.pow(i/8,.7)*1000,()=>floatDots(cx+(Math.random()-.5)*innerWidth*.6,cy+(Math.random()-.5)*innerHeight*.4,4,3,30));
  at(2000,()=>{
    sfx('urDrop');splash('UR','ur');
    flash.className='flash UR';void flash.offsetWidth;flash.classList.add('go');
    band(holo,{duration:3,thick:1.5,amp:28,alpha:.9});band(holo.slice().reverse(),{duration:3.2,thick:.7,amp:20,alpha:.5,delay:.3});
    bubble(innerWidth/2,innerHeight+10,50,{colors,spreadX:innerWidth*.55,size:[4,16],rise:[140,320],life:[2.2,3.4],window:2});
  });
  for(let i=0;i<4;i++)at(2900+i*950+420,()=>pulse(i+4,.3));
  at(4000,()=>{card.classList.add('foil');present();});
  at(5100,()=>{
    sfx('urShimmer');card.classList.add('dissolve');
    const r=card.getBoundingClientRect(),start=performance.now(),dur=1300;
    const shed=()=>{const k=(performance.now()-start)/dur;if(k>1||screen!=='result')return;
      const y=r.top+r.height*k;for(let i=0;i<7;i++)emit(r.left+r.width*Math.random(),y,1,{colors:holo,angle:-Math.PI/2,spread:1.4,speed:[40,160],life:[.7,1.4],size:[1.2,3],gravity:-60,drag:1.6});
      revealTimers.push(setTimeout(shed,30));};
    shed();
  });
  at(6400,()=>{
    sfx('urLand');card.classList.remove('foil','dissolve');
    const [x,y,r]=cardCenter();ripples(x,y,colors,6,big*1.1,2.4,.24);floatDots(x,y,4,80,r.width*1.4);
    for(let k=0;k<3;k++)at(k*240,()=>emit(innerWidth/2,-12,30,{colors:holo,spread:TAU,speed:[30,150],life:[2.6,3.8],size:[2,4.2],gravity:150,drag:1.1,jitter:innerWidth*.55}));
  });
  at(7200,()=>{const end=performance.now()+2600;const drift=()=>{if(performance.now()>end||screen!=='result')return;floatDots(Math.random()*innerWidth,innerHeight*(.3+Math.random()*.6),4,2,40);revealTimers.push(setTimeout(drift,140));};drift();});
  at(10200,()=>{dimTo(0);rays.classList.remove('go');});
}
function setupTwinkles(){
  card.querySelectorAll('.twinkles i').forEach(star=>{
    const place=()=>{
      star.style.left=(6+Math.random()*88).toFixed(1)+'%';star.style.top=(4+Math.random()*92).toFixed(1)+'%';
      star.style.setProperty('--s',(9+Math.random()*13).toFixed(1)+'px');star.style.setProperty('--d',(1.5+Math.random()*1.9).toFixed(2)+'s');
    };
    place();star.style.setProperty('--delay',(-Math.random()*3).toFixed(2)+'s');
    star.addEventListener('animationiteration',place);
  });
}
/* ---------- interface ---------- */
function formatAge(months){
  if(months<12)return `<strong>${months}</strong>个月`;
  const years=Math.floor(months/12),rest=months%12;
  return `<strong>${years}</strong>岁${rest?rest+'个月':''}`;
}
function formatRemaining(months){
  if(months<12)return `<strong>${months}</strong>个月`;
  return `<strong>${Math.floor(months/12)}</strong>年${months%12?months%12+'个月':''}`;
}
const safe=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function birthLabel(p){
  const hist=p.historical;
  if(!hist)return calendar(p.birth);
  return calendar(p.birth)+(hist.birthDetail?hist.birthDetail+'月'+(hist.birthDay?hist.birthDay+'日':''):'');
}
const badge=tier=>tier?`<span class="rarity ${RARITIES[tier].key}">${RARITIES[tier].key}</span>`:'';
function cardGrade({tier,score},key=''){
  const grade=RARITIES[tier].key;
  return `<button type="button" class="rarity card-grade ${grade}" data-score-rank="${key}" aria-label="${grade} ${score}，查看卡片排名">${grade}<strong>${score}</strong></button>`;
}
const serial=p=>`<span class="serial">NO. ${String(p.id).padStart(11,'0')}</span>`;
const views={home:byId('homeView'),result:byId('resultView'),binder:byId('binderView'),market:byId('marketView'),trophy:byId('trophyView'),plaza:byId('plazaView')};
const stage=byId('stage'),pouch=byId('pouch'),card=byId('personCard'),cardStage=byId('cardStage'),dialog=byId('dialog'),packWrap=byId('packWrap');
let screen='home',viewed=null,resultSource='home',binderReturn=null,opening=false,binderFilter=false,binderTier=null,binderPage=0,returnFocus=null;
let batchChargePending=false;
const BINDER_PAGE=20;
const tierFilter=byId('tierFilter'),binderMetadata=new Map();
tierFilter.innerHTML=RARITIES.map((rarity,tier)=>`<button type="button" class="rarity ${rarity.key}" data-tier="${tier}" aria-pressed="false">${rarity.key}</button>`).join('');
let binderIndexedKeys=null,binderIndexedLength=0,binderIndexedNames=null;
function refreshBinderName(meta){
  meta.displayName=nameOf(meta);
  meta.haystack=[meta.name,meta.displayName,meta.searchText].join(' ').toLowerCase();
}
function syncBinderMetadata(){
  const {keys,nameOverrides}=save;
  const replaced=binderIndexedKeys!==keys||keys.length<binderIndexedLength;
  if(replaced){
    const owned=new Set(keys);
    for(const key of binderMetadata.keys())if(!owned.has(key))binderMetadata.delete(key);
  }
  const start=replaced||binderIndexedNames!==nameOverrides?0:binderIndexedLength;
  for(let i=start;i<keys.length;i++){
    const key=keys[i],override=nameOverrides?.[key];
    let meta=binderMetadata.get(key);
    if(!meta){
      const p=loadPerson(key);
      meta={key,id:p.id,age:p.age,tier:p.tier,score:p.score,birth:p.birth,life:p.life??-1,
        profile:p.profile,historical:p.historical,isHistorical:historicalById.has(p.id),place:p.place,
        originalName:p.name,attrs:p.attributes.map(a=>a.score),tags:p.tags.map(({i,tier})=>({i,tier})),
        searchText:[p.place,p.nation,p.era,p.role,p.id].join(' ')};
      binderMetadata.set(key,meta);
    }else if(meta.override===override)continue;
    meta.override=override;
    meta.name=override||meta.originalName;
    refreshBinderName(meta);
  }
  binderIndexedKeys=keys;
  binderIndexedLength=keys.length;
  binderIndexedNames=nameOverrides;
}
pending=savedPending();
let revealQueue=[],revealTotal=1;
let progress=0,tearFrame=0;
const dragThreshold=6;
let grip=null,clickBlocked=false;

const mainViewport=document.querySelector('#frame>main'),sharedDock=byId('sharedDock');
const tabIds={home:'homeButton',binder:'binderButton',trophy:'trophyButton',market:'marketButton',plaza:'plazaButton'};
const tabScroll={};
function updateSharedDock(target){
  const isTab=Object.prototype.hasOwnProperty.call(tabIds,target);
  document.documentElement.classList.toggle('tab-layout',isTab);
  if(isTab&&sharedDock.hidden)requestAnimationFrame(fitDock);
  sharedDock.hidden=!isTab;
  for(const [key,id] of Object.entries(tabIds)){
    const button=byId(id),active=key===target;
    button.classList.toggle('selected',active);
    if(active)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');
  }
}
function show(target){
  const previous=screen;
  if(target!==previous&&Object.prototype.hasOwnProperty.call(tabIds,previous))tabScroll[previous]=mainViewport.scrollTop;
  if(target!==screen){clearTransientFx();if(screen==='home'){clearTrophyText();swap3d.finish?.();clearMouthFx();if(typeof cancelChestFlights==='function')cancelChestFlights();}if(screen==='result')endCeremony();}
  if(screen==='home'&&target!=='home'){
    views.home.classList.add('home-entered');
    for(const slot of tray.children)slot.classList.remove('tray-new','landed');
    clearTimeout(labelWarmTimer);
  }
  if(target==='home'&&screen!=='home'){pack3d.spin=1;pack3d.flyStart=0;}
  screen=target;document.body.dataset.screen=target;
  for(const key of Object.keys(views))views[key].hidden=key!==target;
  updateSharedDock(target);
  if(target!==previous){window.scrollTo(0,0);mainViewport.scrollTop=tabScroll[target]??0;}
  if(target==='home'){
    wakePack();
    if(previous!==target&&batchChargePending)queueMicrotask(finishBatchCharge);
  }
  kickMini();
}
function updateSound(){
  const button=byId('soundButton');
  const label=save.sound?'关闭音效':'开启音效';
  button.innerHTML=icon(save.sound?'sound':'mute');
  button.setAttribute('aria-label',label);button.title=label;
}
let freshTimer=0;
let buffTimer;
function renderBuffs(){
  const now=drawNow(),active=drawMode()==='server'&&drawState;
  const {aura,streakUntil}=active?{aura:{until:active.auraUntil},streakUntil:active.streakUntil}:save.buffs;
  const exp=aura?.until>now,rarity=streakUntil>now;
  let badge=byId('levelBuffs');
  if(!badge&&(exp||rarity)){
    badge=document.createElement('span');
    badge.id='levelBuffs';badge.className='level-num';badge.setAttribute('role','status');
    byId('levelNum').after(badge);
  }
  clearTimeout(buffTimer);
  if(!badge)return;
  const labels=[exp&&'双倍经验',rarity&&'SR 及以上抽卡加成'].filter(Boolean);
  const text=[exp&&'EXP×2',rarity&&'SR+'].filter(Boolean).join(' · ');
  badge.hidden=!text;
  if(badge.textContent!==text)badge.textContent=text;
  badge.title=labels.join('、');badge.setAttribute('aria-label',badge.title);
  if(text)buffTimer=setTimeout(renderBuffs,Math.min(exp?aura.until:Infinity,rarity?streakUntil:Infinity)-now);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)renderBuffs();});
function counters(){
  syncBinderMetadata();
  renderBuffs();
  const count=`已开启 <strong>${number(save.draws)}</strong> 包`;
  const suffix=storageIssue?' · 当前浏览器未能保存进度':'';
  byId('homeCount').innerHTML=count+suffix;
  {const fresh=!save.draws&&!save.keys.length,body=document.body.classList; // a new player's home fills in two seconds after the first pack opens
    if(fresh)body.add('fresh');else if(body.contains('fresh')&&!freshTimer)freshTimer=setTimeout(()=>body.remove('fresh'),2000);}
}
function updateFavoriteButton(button,active){
  const label=active?'取消收藏':'收藏档案';
  button.setAttribute('aria-pressed',String(active));
  button.setAttribute('aria-label',label);
  button.title=label;
}
function favoriteState(){
  const button=byId('favoriteButton');
  updateFavoriteButton(button,!!viewed&&save.favorites.includes(personKey(viewed)));
}
function toggleFavorite(key,button){
  if(drawMode()!=='local'){
    requestDraw('favorite',{key,active:!save.favorites.includes(key)}).then(result=>{if(result){sfx('fav');favoriteState();queueDrawPresentation(result);}});
    return;
  }
  const index=save.favorites.indexOf(key);
  const active=index===-1;
  if(active){
    save.favorites.push(key);sfx('fav');
    if(button){
      button.classList.remove('pop');void button.offsetWidth;button.classList.add('pop');
      const r=button.getBoundingClientRect();
      emit(r.x+r.width/2,r.y+r.height/2,12,{colors:['#ff8fb4','#ffd0e0','#ffffff'],spread:TAU,speed:[40,170],life:[.35,.75],size:[.8,1.8],gravity:120,drag:2.4});
    }
  }else{save.favorites.splice(index,1);sfx('unfav');}
  storeSave();counters();
  return active;
}
const exceededPercent=rank=>((TOTAL-rank)*100/TOTAL).toFixed(2);
const radarSlope=Math.sqrt(3)/2;
const RADAR_DIRECTIONS=[[0,-1],[radarSlope,-.5],[radarSlope,.5],[0,1],[-radarSlope,.5],[-radarSlope,-.5]];
const RADAR_LABELS=[[50,5.5],[87,31],[87,69],[50,94.5],[13,69],[13,31]];
const RADAR_ATTRIBUTE_ORDER=[0,1,2,3,5,4];
function radarMarkup(attributes){
  const axesAttributes=RADAR_ATTRIBUTE_ORDER.map(index=>attributes[index]);
  const peak=Math.max(...axesAttributes.map(item=>item.score));
  const full=peak>100?45:58;
  const reach=score=>score<=100?full*Math.max(0,score)/100:full+(58-full)*Math.min(1,(score-100)/80);
  const point=(axis,score)=>{
    const [x,y]=RADAR_DIRECTIONS[axis],radius=reach(score);
    return [(120+x*radius).toFixed(2),(80+y*radius).toFixed(2)];
  };
  const ring=value=>RADAR_DIRECTIONS.map((_,i)=>point(i,value).join(',')).join(' ');
  const grids=[25,50,75,100].map(value=>`<polygon class="radar-grid${value===100?' radar-limit':''}" points="${ring(value)}"/>`).join('');
  const axes=RADAR_DIRECTIONS.map((_,i)=>{
    const [x,y]=point(i,Math.max(100,axesAttributes[i].score));
    return `<line class="radar-axis" x1="120" y1="80" x2="${x}" y2="${y}"/>`;
  }).join('');
  const vertices=axesAttributes.map(({score},i)=>point(i,score));
  const dots=vertices.map(([x,y],i)=>`<circle class="radar-dot ${RARITIES[axesAttributes[i].tier].key}" cx="${x}" cy="${y}" r="${axesAttributes[i].tier?3.4:2.4}"/>`).join('');
  const buttons=axesAttributes.map(({name,score,rank,tier},i)=>{
    const [x,y]=RADAR_LABELS[i];
    const rarity=RARITIES[tier].key,level=tier?`，${rarity}级`:'';
    return `<button type="button" class="radar-label ${rarity}" data-attribute="${RADAR_ATTRIBUTE_ORDER[i]}" style="--label-x:${x}%;--label-y:${y}%" aria-label="${name}，${score} 分${level}，超越了 ${exceededPercent(rank)}% 的人类，查看排名"><span>${name}</span><span class="radar-readout"><b>${score}</b>${badge(tier)}</span></button>`;
  }).join('');
  return `<div class="attributes"><div class="radar" role="group" aria-label="六项属性雷达图"><svg viewBox="0 0 240 160" aria-hidden="true">${grids}${axes}<polygon class="radar-shape" points="${vertices.map(vertex=>vertex.join(',')).join(' ')}"/>${dots}</svg>${buttons}</div></div>`;
}
function fitCardText(){
  const content=card.querySelector('.record-content');
  if(!content?.clientHeight)return;
  const last=content.lastElementChild;
  const limit=content.clientHeight-(parseFloat(getComputedStyle(content).paddingBottom)||0);
  const fits=()=>last.offsetTop+last.offsetHeight<=limit+2;
  const setScale=step=>card.style.setProperty('--card-font-scale',Math.max(.66,step/25));
  card.style.removeProperty('--card-font-scale');
  // Measure the content's natural height without the radar row taking up unused space.
  card.classList.add('measuring-text');
  if(fits()){
    card.classList.remove('measuring-text');
    return;
  }
  let low=16,high=25;
  while(high-low>1){
    const step=Math.floor((low+high)/2);
    setScale(step);
    if(fits())low=step;
    else high=step;
  }
  setScale(low);
  card.classList.remove('measuring-text');
}
const binderTextScales=new Map();
let binderFitFrame=0,binderCardWidth=0;
function fitBinderText(){
  cancelAnimationFrame(binderFitFrame);
  const content=card.querySelector('.record-content');
  const key=JSON.stringify([LANG,personKey(viewed),viewed.name,viewed.wish,binderCardWidth]);
  const setScale=step=>card.style.setProperty('--card-font-scale',Math.max(.66,step/25));
  if(binderCardWidth&&binderTextScales.has(key)){
    card.classList.remove('measuring-text');
    setScale(binderTextScales.get(key));
    return;
  }
  card.classList.add('measuring-text');
  setScale(25);
  let low=16,high=26,step=25;
  const measure=()=>{
    if(screen!=='result'||resultSource!=='binder'||!content.isConnected)return;
    const style=getComputedStyle(content);
    const limit=content.clientHeight-(parseFloat(style.paddingBottom)||0);
    const last=content.lastElementChild;
    const fits=last.offsetTop+last.offsetHeight<=limit+2;
    if(fits)low=step;
    else high=step;
    if(high-low<=1){
      setScale(low);
      card.classList.remove('measuring-text');
      if(binderCardWidth)cachePut(binderTextScales,key,low,BINDER_PAGE*3);
      return;
    }
    // A candidate size gets one frame to lay out before it is measured.
    step=Math.floor((low+high)/2);
    setScale(step);
    binderFitFrame=requestAnimationFrame(measure);
  };
  binderFitFrame=requestAnimationFrame(measure);
}
let revealTimers=[];
const tagMarkup=tag=>{const rarity=RARITIES[tag.tier].key;return `<button class="ability-tag ${rarity}" data-ability="${tag.i}"><b>${rarity}</b><span>${ABILITIES[tag.i].name}</span></button>`;};
// long-word languages fit two talents to a row
const tagsPerRow=()=>['zh','zh-Hant','ja','ko'].includes(LANG)?3:2;
function allTags(){
  if(!viewed)return;
  openDialog('天赋',`<div class="tag-row all-tags${tagsPerRow()===2?' two':''}">${viewed.tags.map(tagMarkup).join('')}</div>`);
}
const UR_MOTES=Array.from({length:16},(_,i)=>{const r=randomFor(77+i,0x51);return `<i class="${r()<.35?'star':''}" style="--x:${(4+r()*92).toFixed(1)}%;--d:${(5+r()*5).toFixed(2)}s;--t:${(-r()*10).toFixed(2)}s;--s:${(.6+r()*.9).toFixed(2)};--h:${Math.floor(r()*360)}deg;--w:${((r()-.5)*24).toFixed(1)}px"></i>`;}).join('');
// famous people keep their own name outside Chinese
function nameOf(p){
  if((LANG==='zh'||LANG==='zh-Hant')&&p.profile==='japan'&&!p.historical&&p.name!==save.nameOverrides?.[personKey(p)]){
    const [given,family]=p.name.split('·');
    if(family)return family+given;
  }
  if(LANG==='ja'&&p.historical&&/^(CN|JP|KR|KP|TW|HK|MO)$/.test(p.historical.country))return toHant(p.name);
  return !LANG.startsWith('zh')&&p.historical?historicalById.get(p.id)?.[16]??p.name:p.name;
}
function renderPerson(p,source,animate=false,browse=null){
  viewed=p;resultSource=source;binderReturn=browse;
  {const owner=save.pastLives?.[personKey(p)],line=byId('pastLine');line.hidden=!owner;line.textContent=owner?owner+'的前世是：':'';}
  endCeremony();
  const reveal=animate&&!motion.matches;
  const shown=tagsPerRow();
  const tags=p.tags.slice(0,shown).map(tagMarkup).join('')+(p.tags.length>shown?`<button class="ability-more" data-more-tags>查看更多<b>${p.tags.length}</b></button>`:'');
  const historical=p.historical;
  const lifeKnown=p.life!==null;
  const lifeTier=lifespanTier(p.life);
  const lifeRarity=RARITIES[lifeTier].key;
  const ageApprox='';
  const origin=safe(p.nation||p.place)+(p.era?' · '+p.era:'');
  const role=p.role?' · '+safe(p.role):'';
  const grade=RARITIES[p.tier].key;
  cardStage.className='card-stage '+grade+(reveal?'':' lit');
  card.className=`card rarity-frame ${grade}${reveal?' hold':''}`;
  renderCardStack(source==='home'&&revealTotal>1?revealTotal:0,reveal);
  card.innerHTML=`<div class="card-body">${[1,2,3].map(z=>`<i class="edge" style="--z:-${z}px"></i>`).join('')}${reveal&&p.tier?'<div class="card-back" aria-hidden="true"></div>':''}<div class="card-inner">${reveal&&p.tier===4?'<div class="foil-skin" aria-hidden="true"><i></i></div>':''}${p.tier===3?`<div class="twinkles" aria-hidden="true">${'<i></i>'.repeat(11)}</div>`:''}${p.tier===4?`<div class="ur-motes" aria-hidden="true">${UR_MOTES}</div>`:''}<div class="portrait"><canvas width="672" height="352" aria-hidden="true"></canvas><div class="portrait-meta">${serial(p)}</div></div>
    <div class="record"><div class="record-content"><div class="name-row"><span class="rarity name-grade ${grade}">${grade}</span><h2 id="personName" tabindex="-1">${safe(nameOf(p))}</h2><span class="card-score" aria-label="${p.score} 分">${p.score}</span></div><p class="origin">${birthLabel(p)}出生 · ${origin}<br>${calendar(p.year)} · ${p.female?'女':'男'}${role}</p>
    <dl class="life"><div><dt>抽到时</dt><dd>${formatAge(p.age)}</dd></div><div><dt>还能活</dt><dd>${lifeKnown?ageApprox+formatRemaining(p.remaining):'—'}</dd></div><div class="life-span ${lifeTier?'rare-life '+lifeRarity:''}"><dt><button type="button" class="life-rank-trigger" data-life-rank aria-label="一生寿命，查看寿命排名">一生寿命${badge(lifeTier)}</button></dt><dd>${lifeKnown?ageApprox+formatAge(p.life):'未详'}</dd></div></dl>
    ${lifeKnown?`<div class="life-line ${lifeTier?lifeRarity:''}" role="progressbar" aria-label="已度过的寿命" aria-valuenow="${Math.round(100*p.age/p.life)}"><i style="width:${(100*p.age/p.life).toFixed(2)}%"></i></div>`: ''}
    ${p.wish?`<p class="wish"><b>此时的愿望</b>「${safe(p.wish)}」</p>`:''}
    ${radarMarkup(p.attributes)}
    <div class="tags-heading"><strong>天赋</strong></div>${tags?`<div class="tag-row${shown===2?' two':''}">${tags}</div>`:`<p class="no-rare">无</p>`}</div></div></div></div>`;
  if(LANG!=='zh')trNode(card);
  if(reveal&&p.tier)prepareCardBackArt();
  const portraitBox=card.querySelector('.portrait'),baseCanvas=portraitBox.querySelector('canvas');
  if(source==='binder'){
    const row=binderRows.get(personKey(p));
    if(row?.scene){
      baseCanvas.width=PX_W;baseCanvas.height=PX_H;
      baseCanvas.getContext('2d').drawImage(row.canvas,0,0);
      trackPortrait(baseCanvas,row.scene);
    }else{
      requestAnimationFrame(()=>{if(baseCanvas.isConnected&&screen==='result')portrait(baseCanvas,p);});
    }
  }else portrait(baseCanvas,p);
  byId('resultBackLabel').textContent=source==='binder'?'返回图鉴':source==='batch'?'返回结果':source==='gift'?'返回':'返回开包';
  updateAgain(source);
  ctaRow.hidden=source==='binder'||source==='gift'||source==='batch';
  byId('shareRow').hidden=(source!=='binder'&&source!=='batch')||isNamesakeCard(personKey(p));
  favoriteState();counters();show('result');
  const heading=byId('personName');
  if(source==='binder'){
    fitBinderText();
    requestAnimationFrame(()=>{if(heading.isConnected&&screen==='result')heading.focus({preventScroll:true});});
  }else{
    fitCardText();
    heading.focus({preventScroll:true});
  }
  setupTwinkles();
  ctaRow.classList.toggle('waiting',reveal);
  if(reveal)ceremony(p);
  else if(source==='home'&&!revealQueue.length)checkTrophies();
}
function refitCardText(width){
  if(screen==='result'&&resultSource==='binder'){
    if(width&&binderCardWidth!==width){binderCardWidth=width;fitBinderText();}
  }else fitCardText();
}
if(typeof ResizeObserver==='function')new ResizeObserver(([entry])=>refitCardText(entry.contentRect.width)).observe(card);
else addEventListener('resize',()=>refitCardText(card.clientWidth));
document.fonts?.addEventListener('loadingdone',()=>{
  binderTextScales.clear();
  if(screen==='result'&&resultSource==='binder')fitBinderText();
  else fitCardText();
});
// Lenticular frame follows the card's turn (--mx runs from 130% at rest to below 0% fully turned).
let lentBox=null;
function startLenticular(box){
  const first=!lentBox;lentBox=box;
  if(!first)return;
  const step=()=>{
    if(!lentBox?.isConnected||screen!=='result'){lentBox=null;return;}
    const body=lentBox.closest('.card-body');
    const mx=parseFloat(getComputedStyle(body).getPropertyValue('--mx'));
    const t=Number.isFinite(mx)?clamp((105-mx)/85,0,1):0;
    lentBox.style.setProperty('--lt',t.toFixed(3));
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
function tiltCard(event){
  const bounds=card.getBoundingClientRect();
  const x=clamp((event.clientX-bounds.x)/bounds.width,0,1),y=clamp((event.clientY-bounds.y)/bounds.height,0,1);
  clearTimeout(restTimer);card.classList.remove('rest');card.classList.add('tilting');
  card.style.setProperty('--ry',((x-.5)*13).toFixed(2)+'deg');
  card.style.setProperty('--rx',((.5-y)*8).toFixed(2)+'deg');
  card.style.setProperty('--mx',(120-x*150).toFixed(1)+'%');
}
let restTimer=0;
function resetTilt(){
  if(!card.classList.contains('tilting'))return;
  card.classList.remove('tilting');card.classList.add('rest');
  for(const name of ['--rx','--ry','--mx'])card.style.removeProperty(name);
  clearTimeout(restTimer);restTimer=setTimeout(()=>card.classList.remove('rest'),460);
}
card.addEventListener('pointermove',event=>{if(!mobileRender&&!motion.matches&&screen==='result'&&!event.buttons&&!cardStage.classList.contains('advancing'))tiltCard(event);});
for(const type of ['pointerleave','pointerup','pointercancel'])card.addEventListener(type,resetTilt);

const PACK_GLOW=[[.72,.78,.9],[.25,.5,1],[.6,.35,1],[1,.62,.15],[1,.55,.8]];
function setTear(value){
  progress=clamp(value,0,1);
  const p=progress;
  packWrap.classList.toggle('torn',p>0);
  packWrap.style.setProperty('--tear',(p*100).toFixed(3)+'%');
  const tier=glowTier();
  const glow=Math.min(tier>=2?1:.72,p*3.2);
  packWrap.dataset.tier=String(tier);
  packWrap.style.setProperty('--shine',glow.toFixed(3));
  pack3d.glow=PACK_GLOW[tier];
  wakePack();
}
function tearPoint(){
  const rect=pouch.getBoundingClientRect();
  return [rect.x+rect.width*progress,rect.y+rect.height*.125];
}
// Country and era packs: anyone born there (or then), at the pack's odds.
// Exact duplicates are skipped, but the same person at a different age can still appear.
function filterAccepts(f,identity){
  if(f.from!==undefined&&(f.from!==null&&identity.birth<f.from||f.to!==null&&identity.birth>=f.to))return false;
  if(f.countries&&!identity.historical){if(!f.countries.includes(nationOf(identity)))return false;} // ordinary people belong to the country on their card
  else{
    if(f.profiles&&!f.profiles.includes(identity.profile))return false;
    if(f.places&&!f.places.includes(identity.place))return false;
  }
  if(f.female!==undefined&&identity.female!==f.female)return false;
  if(f.age&&identity.maxAge<f.age[0])return false;
  return true;
}
// the ages worth trying for one person: inside the pack's age range when it has one
function filterAges(f,identity,many){
  if(f.age){const lo=f.age[0],hi=Math.min(f.age[1],identity.maxAge);return Array.from({length:many?4:1},()=>lo+Math.floor(Math.random()*(hi-lo+1)));}
  return many?[.3,.5,.7,.9].map(k=>Math.floor(identity.maxAge*k)):[Math.floor(Math.random()*(identity.maxAge+1))];
}
function drawFiltered(kind,weights,lv,keepUR){
  const f=kind.filter,owned=ownedHistoricalStages(save.keys),fits=p=>!f.test||f.test(p),tries=f.test||f.age?9000:60000;
  for(let tier=rollCardTier(weights);tier>=0;tier--){
    if(tier===4||tier===3&&Math.random()<.05){ // famous people who fit the pack
      const pool=HISTORICAL_ROWS.filter(row=>f.countries?f.countries.includes(row[11]):filterAccepts({...f,profiles:null,places:null},identityOf(row[0])));
      for(let n=0;n<40&&pool.length;n++){
        const identity=identityOf(pool[Math.floor(Math.random()*pool.length)][0]);
        const p=snapshot(identity,filterAges(f,identity,false)[0]);
        if(p.tier===tier&&fits(p)&&!owned.has(personKey(p)))return p;
      }
    }
    const block=GIFT_BLOCKS.find(([t])=>t===tier);
    for(let n=0;n<tries;n++){
      const id=block?giftId(giftSlotAt(tier,Math.random())):1+Math.floor(Math.random()*TOTAL),identity=identityOf(id);
      if(identity.historical||!filterAccepts(f,identity))continue;
      for(const age of filterAges(f,identity,!!block)){
        const p=snapshot(identity,age);
        if(p.tier===tier&&fits(p)&&!owned.has(personKey(p)))return p;
      }
    }
    if(tier===4&&keepUR)return drawPityUR(owned,null,p=>filterAccepts(f,p)&&fits(p)&&(!f.age||p.age>=f.age[0]&&p.age<=f.age[1]));
    if(!kind.weights.slice(0,tier).some(Boolean))break; // no lower tier is allowed in this pack
  }
  return drawFromPack('base:1',save.drama,lv).person;
}
// a new player who still has no R after the second pack quietly gets +20% R per pack, until the first R or better;
// the same for SR, +2% per pack, until the first SR or better
function pityWeights(w){
  if(!w[0])return w;
  const total=w.reduce((a,b)=>a+b,0),out=w.slice();
  for(const [p,tier] of [[save.pity,1],[save.pitySR,2]]){
    if(!p||p.off||!p.boost)continue;
    const move=Math.min(out[0],total*p.boost);out[0]-=move;out[tier]+=move;
  }
  return out;
}
// Keep a rolled UR when the pack's usual candidate search would downgrade it.
function drawPityUR(owned,groups=null,accepts=()=>true){
  const pool=HISTORICAL_TIERS[4],offset=Math.floor(Math.random()*pool.length);
  let fallback=null;
  for(let n=0;n<pool.length;n++){
    const {identity,start,span}=pool[(offset+n)%pool.length][1];
    const person=snapshot(identity,start+Math.floor(Math.random()*span));
    if(owned.has(personKey(person)))continue;
    if(person.tier!==4)continue;
    if((!groups||groups.includes(birthGroup(person)))&&accepts(person))return person;
    fallback??=person;
  }
  return fallback??drawPerson(11451419198);
}
// Store misses as an integer. -1 permanently closes the first-UR bonus.
function urPityWeights(weights,lv){
  if(lv<LEVEL_REFERENCE||save.urPity<=0)return weights;
  const total=weights.reduce((sum,w)=>sum+w,0),ur=weights[4],other=total-ur;
  if(other<=0)return weights;
  const move=Math.min(other,total*save.urPity/500),scale=(other-move)/other;
  return weights.map((weight,tier)=>tier===4?ur+move:weight*scale);
}
function boostRarityWeights(weights,active){
  if(!active)return weights;
  const low=weights[0]+weights[1],high=weights[2]+weights[3]+weights[4];
  if(!low||!high)return weights;
  const moved=Math.min(low,high);
  return weights.map((weight,tier)=>weight*(tier<2?(low-moved)/low:(high+moved)/high));
}
function packPityProgress(){
  return {lv:save.level.lv,charge:save.level.charge};
}
function advancePackPity(progress,tier,units=expUnits(tier)){
  if(tier===4)save.urPity=-1;
  else if(progress.lv>=LEVEL_REFERENCE&&save.urPity>=0)save.urPity=Math.min(500,save.urPity+1);
  const charge=progress.charge+units;
  progress.lv+=Math.floor(charge/LEVEL_CELLS);
  progress.charge=charge%LEVEL_CELLS;
}
function pityAfterPack(people){
  const best=Math.max(...people.map(who=>who.tier));
  for(const [field,tier,step,cap] of [['pity',1,.2,.8],['pitySR',2,.02,.5]]){
    const p=save[field];if(!p||p.off)continue;
    if(best>=tier){save[field]={off:true,boost:0};continue;}
    if(save.draws>=2)p.boost=Math.min(cap,(p.boost??0)+step);
  }
}
function drawFromPack(key,state=save.drama,lv=save.level.lv,batchNames){
  const kind=packKind(key),boosted=save.buffs.streakUntil>gameNow();
  if(kind.famous)return {person:drawFamousPack(kind,Math.random,boosted),queue:state.queue.slice()};
  const baseWeights=pityWeights(kind.weights),pityAdjusted=urPityWeights(baseWeights,lv);
  const weights=boostRarityWeights(pityAdjusted,boosted);
  const keepUR=pityAdjusted!==baseWeights;
  if(kind.filter)return {person:availableWish(drawFiltered(kind,weights,lv,keepUR),new Set(save.wishHistory)),queue:state.queue.slice()};
  const recentNames=new Set(save.keys.slice(-99).map(item=>{
    const id=Number(item.split(':')[0]);
    if(batchNames?.has(id))return batchNames.get(id);
    const name=identityOf(id).name;
    batchNames?.set(id,name);
    return name;
  }));
  if(!save.draws&&!save.keys.length){ // a new player's very first card is always an N
    for(let i=0;i<12;i++){const first=drawDramaticPack(state,save.wishHistory,[1,0,0,0,0],recentNames,new Set(),kind.groups);if(first.person.tier===0)return first;}
  }
  const got=drawDramaticPack(state,save.wishHistory,weights,recentNames,ownedHistoricalStages(save.keys),kind.groups,keepUR);
  if(got.person.tier===4&&Math.random()<.05){ // now and then a UR is one of the two prehistoric look-alikes
    const choices=[];
    for(const id of [1635859085,4469487301]){
      for(let n=0;n<8;n++){
        const person=drawPerson(id);
        if(!save.keys.includes(personKey(person))){choices.push(person);break;}
      }
    }
    if(choices.length)return {...got,person:choices[Math.floor(Math.random()*choices.length)]};
  }
  return got;
}
// Bookkeeping for one collected card; finishPack replays exactly what createPending simulated.
function collectCard(who,queue){
  const key=personKey(who);
  if(!save.keys.includes(key))save.keys.push(key);
  save.wishHistory=rememberWish(save.wishHistory,who.wishId);
  if(who.wishId&&who.wishId!==loadPerson(key).wishId)save.cardWishes[key]=who.wishId;
  else delete save.cardWishes[key];
  save.drama=advanceDrama(save.drama,who,queue);
}
// Every card of a multi-card pack is decided before tearing, so the tear can glow with the pack's best card.
function drawPackRest(first,queue,packKey,batchNames){
  const total=packCards(packKey);if(total<=1)return [];
  const keep={keys:save.keys.slice(),wishHistory:save.wishHistory.slice(),cardWishes:{...save.cardWishes},drama:JSON.parse(JSON.stringify(save.drama)),urPity:save.urPity};
  const rest=[],progress=packPityProgress();
  try{
    collectCard(first,queue);
    advancePackPity(progress,first.tier);
    for(let n=1;n<total;n++){
      const next=drawFromPack(packKey,save.drama,progress.lv,batchNames);
      const who=availableWish(next.person,new Set(save.wishHistory));
      collectCard(who,next.queue);
      advancePackPity(progress,who.tier);
      rest.push({key:personKey(who),wishId:who.wishId,queue:next.queue,tier:who.tier});
    }
  }finally{Object.assign(save,keep);}
  return rest;
}
const pendingTier=()=>Math.max(pending?.tier??0,...(save.pending?.rest??[]).map(card=>card.tier??0));
// Every light shown while a pack opens follows its best card.
const glowTier=pendingTier;
// Name packs. Past-life: the same name always leads to the same person, for every player. Namesake: a random person who carries the name.
const namePackKind=()=>(k=>NAME_PACKS[k]?k:null)(save.currentPack.split(':')[0]);
const isPastPack=()=>namePackKind()==='past';
let pastName=save.pending?.name??'';
function pastLife(name){
  let a=0x811c9dc5,b=0x9e3779b1;
  for(const ch of name.normalize('NFKC')){const c=ch.codePointAt(0);a=Math.imul(a^c,0x01000193)>>>0;b=Math.imul(b+c^b>>>15,0x85ebca6b)>>>0;}
  a=Math.imul(a^a>>>16,0xc2b2ae35)>>>0;b=Math.imul(b^b>>>13,0x27d4eb2f)>>>0;
  const r=randomFor(a,b),tier=rollCardTier(NAME_PACK_WEIGHTS,r);
  if(tier===4){const row=HISTORICAL_ROWS[Math.floor(r()*HISTORICAL_ROWS.length)],identity=identityOf(row[0]);return snapshot(identity,Math.floor(r()*(identity.maxAge+1)));}
  const block=GIFT_BLOCKS.find(([t])=>t===tier);
  let last=null;
  for(let n=0;n<200;n++){
    const id=block?giftId(giftSlotAt(tier,r())):1+Math.floor(r()*TOTAL),identity=identityOf(id);
    if(identity.historical)continue;
    const ages=block?[.3,.5,.7,.9].map(f=>Math.floor(identity.maxAge*f)):[Math.floor(r()*(identity.maxAge+1))];
    for(const age of ages){last=snapshot(identity,age);if(last.tier===tier)return last;}
  }
  return last;
}
// Which name cultures a typed name belongs to: its script first, then the game's own name lists, then the device language.
function nameProfiles(name){
  const has=re=>re.test(name);
  if(has(/[\u3040-\u30ff]/))return ['japan'];
  if(has(/[\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/))return ['korea'];
  if(has(/[\u0b80-\u0bff]/))return ['tamil'];
  if(has(/[\u0980-\u09ff]/))return ['india','southasiaMuslim'];
  if(has(/[\u0900-\u097f\u0a00-\u0b7f\u0c00-\u0dff]/))return ['india','tamil'];
  if(has(/[\u0e00-\u0e7f]/))return ['thai'];
  if(has(/[\u0e80-\u0eff\u1000-\u109f\u1780-\u17ff]/))return ['southeast'];
  if(has(/[\u0590-\u05ff]/))return ['west','westAncient'];
  if(has(/[\u0679\u0688\u0691\u06ba\u06be\u06c1\u06d2]/))return ['southasiaMuslim'];
  if(has(/[\u0600-\u06ff\u0750-\u077f]/))return has(/[\u067e\u0686\u0698\u06af\u06cc\u06a9]/)?['persian','iran']:['west'];
  if(has(/[\u0370-\u03ff]/))return ['mediterranean','europe'];
  if(has(/[\u0400-\u04ff]/))return ['russian'];
  if(has(/[\u1200-\u137f]/))return ['eastafrica'];
  if(has(/[\u4e00-\u9fff\u3400-\u4dbf]/)){
    const parts=name.split(/[·•・.\s]+/).filter(Boolean);
    if(parts.length>1){ // a transliterated foreign name: whichever name list knows the most of its parts
      let best=[],top=0;
      for(const key of Object.keys(NAME_POOLS)){if(key==='early')continue;const {given,family}=nameParts(key);const hits=parts.filter(p=>given.has(p)||family.has(p)).length;if(hits>top){top=hits;best=[key];}else if(hits&&hits===top)best.push(key);}
      return best.length?best:['british','north','europe'];
    }
    // family name first, then a given name that only that people uses
    for(const key of ['korea','vietnam','japan']){const {given,family}=nameParts(key);for(let i=1;i<name.length;i++)if(family.has(name.slice(0,i))&&given.has(name.slice(i)))return [key];}
    const lang=(settlementLang??navigator.language??'').toLowerCase();
    if(lang.startsWith('ja')&&!CHINA_PROFILES.some(k=>[...nameParts(k).family].some(f=>name.startsWith(f))))return ['japan'];
    if(lang.startsWith('ko'))return ['korea'];
    return CHINA_PROFILES;
  }
  if(has(/[a-z]/i))return NAME_LANGS[latinNameLanguage(name)];
  return CHINA_PROFILES;
}
// A random ordinary person from those cultures, at the pack's odds, who will carry the typed name.
function namesake(name){
  { // the person themselves, once in a while
    const id=FAMOUS_BY_NAME(name);
    if(id&&Math.random()<.01){const identity=identityOf(id),owned=ownedHistoricalStages(save.keys);
      for(let n=0;n<12;n++){
        const p=snapshot(identity,Math.floor(Math.random()*(identity.maxAge+1)));
        if(!owned.has(personKey(p)))return p;
      }}
  }
  const want=new Set(nameProfiles(name));
  const pityAdjusted=urPityWeights(NAME_PACK_WEIGHTS,save.level.lv);
  const boosted=settlementTime===undefined?streakDeadline()>drawNow():save.buffs.streakUntil>settlementTime;
  const weights=boostRarityWeights(pityAdjusted,boosted);
  for(let tier=rollCardTier(weights);tier>=0;tier--){
    const block=GIFT_BLOCKS.find(([t])=>t===tier);
    for(let n=0;n<40000;n++){
      const id=block?giftId(giftSlotAt(tier,Math.random())):1+Math.floor(Math.random()*TOTAL),identity=identityOf(id);
      if(identity.historical||!want.has(identity.profile))continue;
      const ages=block?[.3,.5,.7,.9].map(f=>Math.floor(identity.maxAge*f)):[Math.floor(Math.random()*(identity.maxAge+1))];
      for(const age of ages){
        const p=snapshot(identity,age);
        if(p.tier===tier&&!save.keys.includes(personKey(p)))return p;
      }
    }
    if(tier===4&&weights!==NAME_PACK_WEIGHTS)return drawPityUR(ownedHistoricalStages(save.keys),null,p=>want.has(p.profile));
  }
  return drawFromPack('base:1').person;
}
// Asks for the name before the pack can be torn. Returns true while the pack is still waiting for it.
function needsPastName(){
  const kind=namePackKind();
  if(!kind||pending&&save.pending?.name)return false;
  if(pastName&&!pending)return false;
  openDialog(NAME_PACKS[kind][0],`<p class="gift-lead">${NAME_PACKS[kind][1]}</p><input class="gift-input" id="pastInput" maxlength="20" autocomplete="off" placeholder="你的名字"><div class="share-actions"><button type="button" class="claim" data-past>确定</button></div>`);
  return true;
}
dialog.addEventListener('click',event=>{
  if(!event.target.closest('[data-past]'))return;
  const name=byId('pastInput').value.trim();if(!name)return;
  pastName=name;pending=null;save.pending=null;dialog.close();
});
function parkPending(){ // set the pre-drawn pack aside, untouched, until the player comes back to it
  if(!pending||!save.pending)return;
  (save.parked??={})[save.pending.pack??'base:1']=save.pending;pending=null;save.pending=null;
}
function createPending(){
  if(drawMode()!=='local')return;
  if(pending&&(save.pending?.pack??'base:1')!==save.currentPack)parkPending();
  if(pending)return;
  const parked=save.parked?.[save.currentPack];
  if(parked){
    delete save.parked[save.currentPack];
    save.pending=parked;pending=savedPending();if(parked.name)pastName=parked.name;storeSave();counters();return;
  }
  if(isPastPack()){
    pending=pastLife(pastName);
    save.pending={cards:[personKey(pending)],queue:save.drama.queue.slice(),wishId:pending.wishId,pack:save.currentPack,name:pastName,rest:[]};
    storeSave();counters();return;
  }
  if(namePackKind()==='namesake'){
    pending=namesake(pastName);
    save.pending={cards:[personKey(pending)],queue:save.drama.queue.slice(),wishId:pending.wishId,pack:save.currentPack,name:pastName,rest:[]};
    storeSave();counters();return;
  }
  let next=drawFromPack(save.currentPack);
  pending=next.person;
  save.pending={cards:[personKey(pending)],queue:next.queue,wishId:pending.wishId,pack:save.currentPack};
  if(namePackKind()==='namesake')save.pending.name=pastName;
  save.pending.rest=drawPackRest(pending,next.queue,save.currentPack);
  storeSave();
  counters();
}
function cancelTearFrame(){
  if(tearFrame)cancelAnimationFrame(tearFrame);
  tearFrame=0;
}
function springBack(){
  cancelTearFrame();
  if(progress===0||motion.matches){setTear(0);return;}
  const start=performance.now();
  const distance=progress;
  const frequency=16;
  function tick(now){
    const time=Math.max(0,(now-start)/1000);
    const left=distance*(1+frequency*time)*Math.exp(-frequency*time);
    if(left<.0015||time>.56){
      tearFrame=0;
      setTear(0);
      return;
    }
    setTear(left);
    tearFrame=requestAnimationFrame(tick);
  }
  tearFrame=requestAnimationFrame(tick);
}
function dismissGuide(){
  if(save.guideSeen)return;
  save.guideSeen=true;
  packWrap.classList.add('has-interacted');
  storeSave();
}
function beginGrip(event){
  if(opening||swapping||dialog.open||screen!=='home'||grip||event.button!==0||!event.isPrimary)return;
  if(!hasPack())return; // nothing left to open
  if(chestBusy&&shownCount(save.currentPack)<1)cancelChestFlights();
  if(needsPastName()){clickBlocked=true;return;}
  cancelTearFrame();
  clickBlocked=false;
  dismissGuide();
  const control=event.currentTarget;
  const width=control.getBoundingClientRect().width;
  grip={id:event.pointerId,x:event.clientX,y:event.clientY,start:progress,control,active:false,
    travel:clamp(width*.72,92,170)};
  control.setPointerCapture(event.pointerId);
  control.classList.add('dragging');
  packWrap.classList.add('gripped');
  wakePack();
  audio();
}
function clearGrip(){
  const {control,id}=grip;
  grip=null;
  tearStop();
  control.classList.remove('dragging');
  packWrap.classList.remove('gripped');
  if(control.hasPointerCapture(id))control.releasePointerCapture(id);
}
function gripProgress(clientX){
  const distance=grip.start*grip.travel+clientX-grip.x;
  return distance>=grip.travel-3?1:clamp(distance/grip.travel,0,1);
}
function moveGrip(event){
  if(grip?.id!==event.pointerId||opening)return;
  const dx=event.clientX-grip.x,dy=event.clientY-grip.y;
  if(Math.hypot(dx,dy)>=dragThreshold)clickBlocked=true;
  if(!grip.active){
    if(Math.abs(dx)<dragThreshold||Math.abs(dx)<Math.abs(dy)*.58)return;
    if(dx<0&&grip.start===0)return;
    grip.active=true;
    createPending();
    tearStart();
  }
  const value=gripProgress(event.clientX);
  if(motion.matches){
    if(value>=1){cancelTearFrame();clearGrip();finishPack();}
    return;
  }
  const delta=value-progress;
  tearDrive(Math.abs(delta),value);
  if(delta>.004){
    const [x,y]=tearPoint();
    emit(x,y,delta>.03?3:1,{colors:TIER_COLORS[glowTier()],angle:-Math.PI/2.4,spread:1.9,speed:[40,220],life:[.3,.7],size:[.7,1.9],gravity:380,drag:2.2});
  }
  if(value>=1){
    cancelTearFrame();
    setTear(1);
    clearGrip();
    finishPack();
    return;
  }
  cancelTearFrame();
  tearFrame=requestAnimationFrame(()=>{
    tearFrame=0;
    setTear(value);
  });
}
function endGrip(event){
  if(grip?.id!==event.pointerId)return;
  const released=event.type==='pointerup';
  const tap=released&&!grip.active&&Math.hypot(event.clientX-grip.x,event.clientY-grip.y)<10;
  if(!tap)clickBlocked=true;
  const value=released&&grip.active?gripProgress(event.clientX):progress;
  if(released&&grip.active&&!motion.matches)setTear(value);
  clearGrip();
  if(value>=1){cancelTearFrame();finishPack();}
  else if(tap){clickBlocked=false;autoTear(event);}
  else springBack();
}
function autoTear(event){
  if(opening||swapping||grip||dialog.open||screen!=='home'||(event.detail>0&&clickBlocked))return;
  if(!hasPack())return;
  if(needsPastName())return;
  dismissGuide();
  cancelTearFrame();
  createPending();
  animateTear();
}
function animateTear(){
  sfx('tear');
  opening=true;
  pouch.setAttribute('aria-busy','true');
  const from=progress;
  const started=performance.now();
  const duration=760*(1-from);
  let sparkAt=0;
  function animate(now){
    try{
      const still=motion.matches;
      const linear=!still&&duration>0?clamp((now-started)/duration,0,1):1;
      const step=linear<.5?2*linear*linear:1-Math.pow(-2*linear+2,2)/2;
      if(!still)setTear(from+(1-from)*step);
      if(!still&&now-sparkAt>28){
        sparkAt=now;
        const [x,y]=tearPoint();
        emit(x,y,2,{colors:TIER_COLORS[glowTier()],angle:-Math.PI/2.4,spread:1.9,speed:[50,240],life:[.3,.7],size:[.7,1.9],gravity:380,drag:2.2});
      }
      if(linear<1){
        tearFrame=requestAnimationFrame(animate);
        return;
      }
      tearFrame=0;
      opening=false;
      finishPack();
    }catch(e){console.warn('Pack animation interrupted',e);recoverPackInput();}
  }
  if(motion.matches)animate(started);
  else tearFrame=requestAnimationFrame(animate);
}
pouch.addEventListener('click',autoTear);
pouch.addEventListener('pointerdown',beginGrip);
pouch.addEventListener('pointermove',moveGrip);
pouch.addEventListener('pointerup',endGrip);
pouch.addEventListener('pointercancel',endGrip);
pouch.addEventListener('lostpointercapture',endGrip);
let __singlePackTimer=0,__singlePackPerson=null;
function prepareNext(skipped=false){
  if(opening)return;
  __singlePackPerson=null;
  endCeremony();
  revealQueue=[];
  revealTotal=1;
  renderCardStack(0);
  show('home');
  syncCurrentPack();checkTrophies();if(trophyReady){dockToQueue();updateMarketDot();}setTimeout(playCharge,350);
  cancelTearFrame();
  setTear(0);
  if(!mobileRender)pouch.focus({preventScroll:true});
  window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:false}}));
  window.dispatchEvent(new CustomEvent('game:reveal-end',{detail:{skipped:!!skipped}}));
}
function recoverPackInput(){
  cancelTearFrame();opening=false;clickBlocked=false;__singlePackPerson=null;
  if(grip){try{clearGrip();}catch{grip=null;}}
  stage.classList.remove('opening');pack3d.flyStart=0;pouch.removeAttribute('aria-busy');
  try{setTear(0);}catch(e){console.warn('Pack visual recovery interrupted',e);}
  window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:false}}));
}
function commitPack(packKey,person,firstQueue,rest,collect,batchNames){
  const name=save.pending?.name,kind=packKey.split(':')[0];
  if(name&&kind==='past')save.pastLives[personKey(person)]=name;
  if(name&&kind==='namesake'){
    save.nameOverrides[personKey(person)]=name;
    person={...person,name};
  }
  const pity=packPityProgress(),people=[person];
  save.draws++;
  trophyDay();
  advancePackPity(pity,person.tier,collect(person,firstQueue));
  if(rest){
    for(const card of rest){
      const who=applyWish(loadPerson(card.key),card.wishId);
      advancePackPity(pity,who.tier,collect(who,card.queue));
      people.push(who);
    }
  }else{
    for(let i=1;i<packCards(packKey);i++){
      const next=drawFromPack(packKey,save.drama,pity.lv,batchNames);
      const who=availableWish(next.person,new Set(save.wishHistory));
      advancePackPity(pity,who.tier,collect(who,next.queue));
      people.push(who);
    }
  }
  if(--save.packs[packKey]===0)delete save.packs[packKey];
  save.pending=null;
  pending=null;
  trophyOnPack(packKey,people);
  pityAfterPack(people);
  return people;
}
async function finishPack(){
  const hosted=drawMode()!=='local';
  if(opening||(!hosted&&!pending)||!hasPack())return;
  opening=true;
  pouch.setAttribute('aria-busy','true');
  const levelBefore=save.level.lv,beforeKeys=new Set(save.keys);
  const packKey=hosted?save.currentPack:save.pending?.pack??save.currentPack;
  let people;
  if(hosted){
    const result=await requestDraw('open',{packKey,...(pastName&&{name:pastName})});
    if(!result){opening=false;recoverPackInput();return;}
    people=drawCards(result);
    queueDrawPresentation(result);
  }else{
    if(save.pending?.name&&packKey.split(':')[0]==='namesake')binderIndexedNames=null;
    const auraStartedAt=gameNow();
    people=commitPack(packKey,pending,save.pending?.queue??save.drama.queue,save.pending?.rest,(who,queue)=>{
      collectCard(who,queue);
      return gainCardExp(who.tier,'draw',true,auraStartedAt);
    });
  }
  pending=people[0];
  if(NAME_PACKS[packKey.split(':')[0]])pastName='';
  if(!save.packs[packKey])save.currentPack=ownedPacks()[0]??'base:1';
  const [person,...rest]=people;
  revealQueue=rest;
  revealTotal=packCards(packKey);
  storeSave();counters();
  window.dispatchEvent(new Event('game:save-pack-complete'));
  if(people.length>1){
    __singlePackPerson=null;
    const seenNew=new Set();
    const newKeys=[];
    for(const who of people){
      const k=personKey(who);
      if(!beforeKeys.has(k)&&!seenNew.has(k)){seenNew.add(k);newKeys.push(k);}
    }
    window.dispatchEvent(new CustomEvent('game:pack-opened',{
      detail:{packKey,openedPacks:1,cards:people,newKeys,levelBefore,levelAfter:save.level.lv,singleMultiPack:true},
    }));
  }else{
    __singlePackPerson=person;
    window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:true}}));
  }
  const still=motion.matches;
  const rect=still?null:pouch.getBoundingClientRect();
  if(!still){
    stage.classList.add('opening');
    pack3d.flyStart=performance.now();wakePack();
  }
  const best=Math.max(person.tier,...revealQueue.map(who=>who.tier));
  __singlePackTimer=window.setTimeout(()=>{
    __singlePackTimer=0;
    __singlePackPerson=null;
    stage.classList.remove('opening');
    pack3d.flyStart=0;
    pending=null;
    opening=false;
    pouch.removeAttribute('aria-busy');
    try{setTear(0);}catch(e){console.warn('Pack reset interrupted',e);}
    try{renderPerson(person,'home',true);}catch(e){console.warn('Card presentation interrupted',e);recoverPackInput();}
  },still?0:470);
  try{if(rect)burstFx(rect,best);sfx('burst',best);}catch(e){console.warn('Pack burst interrupted',e);}
}
function updateBinderCount(){
  byId('binderCount').textContent=`已收录 ${number(save.keys.length)} 张卡 · ${number(save.favorites.length)} 张已收藏`;
}
const binderRows=new Map(),visibleBinderRows=new Map(),pendingBinderPortraits=new Set();
let binderListOrder=null;
let binderPortraitTask=0;
function queueBinderPortraits(){
  if(binderPortraitTask||!pendingBinderPortraits.size)return;
  const paint=()=>{
    binderPortraitTask=0;
    if(screen!=='binder')return;
    const row=pendingBinderPortraits.values().next().value;
    if(!row)return;
    pendingBinderPortraits.delete(row);
    row.scene=portrait(row.canvas,loadCollectedPerson(row.key));
    queueBinderPortraits();
  };
  // Use one idle slice per portrait so a cold page cannot consume a frame.
  binderPortraitTask=window.requestIdleCallback?requestIdleCallback(paint):requestAnimationFrame(paint);
}
const binderPortraitObserver=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries){
    const row=visibleBinderRows.get(entry.target);
    if(!row)continue;
    if(!entry.isIntersecting){pendingBinderPortraits.delete(row);continue;}
    if(row.scene)trackPortrait(row.canvas,row.scene);
    else pendingBinderPortraits.add(row);
  }
  queueBinderPortraits();
},{rootMargin:'120px'}):null;
function renderBinderRows(keys,favored,emptyText,getOrder){
  binderListOrder=getOrder;
  const list=byId('binderList');
  const rows=keys.map(key=>{
    const p=binderMetadata.get(key),active=favored.has(key);
    let row=binderRows.get(key);
    if(!row){
      const node=document.createElement('article');
      node.className=`binder-card rarity-frame ${RARITIES[p.tier].key}`;
      node.innerHTML=`<button type="button" class="binder-open" data-person="${key}">
        <span class="thumb"><canvas width="84" height="44" aria-hidden="true"></canvas></span>
        <span class="binder-meta"><strong></strong><small>${safe(p.place)} · ${Math.floor(p.age/12)||p.age}${p.age>=12?'岁':'个月'}</small></span>
      </button>
      <div class="portrait-meta binder-portrait-meta">${serial(p)}${cardGrade(p,key)}</div>
      <button type="button" class="binder-favorite favorite" data-favorite="${key}">${icon('heart')}</button>`;
      row={key,node,canvas:node.querySelector('canvas'),nameNode:node.querySelector('strong'),favorite:node.querySelector('[data-favorite]')};
    }
    if(row.name!==p.displayName){row.name=p.displayName;row.nameNode.textContent=row.name;}
    if(row.favorite.getAttribute('aria-pressed')!==String(active))updateFavoriteButton(row.favorite,active);
    cachePut(binderRows,key,row,BINDER_PAGE*3);
    return row;
  });
  const wanted=new Set(rows.map(row=>row.node));
  for(const node of Array.from(list.children)){
    if(wanted.has(node))continue;
    binderPortraitObserver?.unobserve(node);
    pendingBinderPortraits.delete(visibleBinderRows.get(node));
    visibleBinderRows.delete(node);
    node.remove();
  }
  if(!rows.length){list.innerHTML=`<p class="empty">${emptyText}</p>`;return;}
  rows.forEach((row,i)=>{
    const {node}=row;
    if(list.children[i]!==node)list.insertBefore(node,list.children[i]??null);
    if(visibleBinderRows.has(node))return;
    visibleBinderRows.set(node,row);
    if(binderPortraitObserver)binderPortraitObserver.observe(node);
    else if(row.scene)trackPortrait(row.canvas,row.scene);
    else pendingBinderPortraits.add(row);
  });
  queueBinderPortraits();
}
function renderBinder(){
  tierFilter.classList.toggle('active',binderTier!==null);
  tierFilter.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.tier)===binderTier)));
  byId('allTab').setAttribute('aria-pressed',String(!binderFilter));
  byId('favoritesTab').setAttribute('aria-pressed',String(binderFilter));
  updateBinderCount();
  if(window.__renderBinderMod?.())return;
  const favored=new Set(save.favorites);
  let keys=binderFilter?save.keys.filter(key=>favored.has(key)):save.keys;
  if(binderTier!==null)keys=keys.filter(key=>binderMetadata.get(key)?.tier===binderTier);
  const pages=Math.max(1,Math.ceil(keys.length/BINDER_PAGE));binderPage=Math.min(binderPage,pages-1);
  const pager=byId('binderPager');pager.hidden=pages<=1;
  pager.innerHTML=`<button type="button" data-page="-1" aria-label="上一页" ${binderPage?'':'disabled'}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button><span><b>${binderPage+1}</b> / ${pages}</span><button type="button" data-page="1" aria-label="下一页" ${binderPage<pages-1?'':'disabled'}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  const length=keys.length,end=length-binderPage*BINDER_PAGE;
  renderBinderRows(keys.slice(Math.max(0,end-BINDER_PAGE),end).reverse(),favored,binderFilter?'暂无收藏':'暂无卡片',()=>keys.slice(0,length).reverse());
}
function showBinder(){
  renderBinder();show('binder');
}
let dialogBack=null;
let dialogPage=null;
const dialogHistory=[];
const dialogPageExit=byId('dialogPageExit');
function updateDialogPageExit(){
  dialog.toggleAttribute('data-dialog-page',!!dialogPage);
  dialogPageExit.hidden=!dialogPage;
  const canGoBack=dialogHistory.length>0;
  dialogPageExit.toggleAttribute('data-back',canGoBack);
  dialogPageExit.setAttribute('aria-label',canGoBack?'返回上一级':'关闭');
}
function animateDialogPage(direction){
  const body=byId('dialogBody');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  body.getAnimations().forEach(animation=>animation.cancel());
  body.animate([{opacity:.65,translate:`${direction*6}px 0`},{opacity:1,translate:'0 0'}],{duration:180,easing:'ease-out'});
}
function openDialog(title,html,back=null,page=null){
  const heading=byId('dialogTitle');
  const body=byId('dialogBody');
  const wasOpen=dialog.open;
  if(!wasOpen||!page||page.navigation==='root'){
    dialogHistory.length=0;
  }else if(page.navigation!=='replace'){
    dialogHistory.push({title:heading.textContent,nodes:[...body.childNodes],focus:page.trigger||document.activeElement,scroll:dialog.scrollTop,page:dialogPage,back:dialogBack});
  }
  dialogBack=back;
  dialogPage=page;
  updateDialogPageExit();
  heading.textContent=title;
  body.innerHTML=html;
  if(!wasOpen){
    returnFocus=document.activeElement;
    dialog.showModal();
    heading.focus({preventScroll:true});
    sfx('sheet');
  }else if(page){
    heading.focus({preventScroll:true});
    if(page.navigation!=='replace')animateDialogPage(1);
  }
  dialog.scrollTop=0;
}
function leaveDialogPage(){
  if(dialogPage.canLeave?.()===false)return;
  dialogPage.onLeave?.();
  const previous=dialogHistory.pop();
  if(!previous){dialog.close();return;}
  dialogPage=previous.page;
  dialogBack=previous.back;
  updateDialogPageExit();
  const heading=byId('dialogTitle');
  heading.textContent=previous.title;
  byId('dialogBody').replaceChildren(...previous.nodes);
  (previous.focus?.isConnected?previous.focus:heading).focus({preventScroll:true});
  dialog.scrollTop=previous.scroll;
  animateDialogPage(-1);
}
function rankPanel(tier,value,place){
  const rarity=RARITIES[tier];
  const head=tier?`<div class="rank-head">${badge(tier)}<span>全人类排名${rarity.rank}</span></div>`:'';
  return `<div class="rank-panel ${rarity.key}">${head}<strong>${value}</strong><small>${place}</small></div>`;
}
function placementDetails(title,tier,value,placement){
  openDialog(title,rankPanel(tier,value,`第 ${number(1+Math.round(placement.above))} 名 / ${number(placement.total)} 人`));
}
function cardScoreDetails(person){
  if(!person)return;
  placementDetails('卡片排名',person.tier,`${person.score} 分`,scorePlacement(person.score));
}
function lifeDetails(person){
  if(!person)return;
  if(person.life===null){
    openDialog('寿命排名','<p>暂无排名</p>');
    return;
  }
  const approximate='';
  placementDetails('寿命排名',lifespanTier(person.life),approximate+formatAge(person.life).replace(/<\/?strong>/g,''),lifespanPlacement(person.life));
}
function rules(){
  openDialog('开包说明','<p>每包一张。点击卡包，或向右拖动封口即可撕开。撕到一半松手会回弹。</p><p>相同编号代表同一人，年龄可不同。</p>');
}
function attributeDetails(index){
  const item=viewed?.attributes[index];
  if(!item)return;
  const rarity=RARITIES[item.tier];
  const percentile=exceededPercent(item.rank);
  openDialog(item.name,rankPanel(item.tier,`${item.score} 分`,`第 ${number(item.rank)} 名 / ${number(TOTAL)} 人`)+`<p>超越了 ${percentile}% 的人类。</p>`);
}
function abilityDetails(i,back=null){
  const tag=viewed?.tags.find(item=>item.i===i);
  if(!tag)return;
  const ability=ABILITIES[i],rarity=RARITIES[tag.tier];
  openDialog(ability.name,rankPanel(tag.tier,`第 ${number(tag.rank)} 名`,`${number(TOTAL)} 人`)+`${tag.early?`<p><b>生得太早</b>　${ability.name}要到 ${ability.since} 年前后才出现。</p>`:''}<p>${ability.description}</p>${ability.examples?`<p><b>可体现于</b>　${ability.examples}</p>`:''}`,back);
}
const cardStack=byId('cardStack');
let cardBackArtStarted=false;
function prepareCardBackArt(){
  if(cardBackArtStarted)return;
  cardBackArtStarted=true;
  const texture=document.createElement('canvas');
  texture.width=1440;
  texture.height=2880;
  drawCardBack(texture);
  texture.toBlob(blob=>{
    if(!blob){cardBackArtStarted=false;return;}
    cardStage.style.setProperty('--card-back-art',`url(${URL.createObjectURL(blob)})`);
  });
}
function renderCardStack(total,faceDown=false){
  const hasStack=total>1,behind=hasStack?revealQueue.length:0;
  cardStage.classList.toggle('with-stack',hasStack);
  cardStage.classList.toggle('stack-pending',hasStack&&faceDown);
  if(!hasStack){
    cardStage.style.removeProperty('--stack-overhang');
    cardStack.replaceChildren();
    return;
  }
  prepareCardBackArt();
  const stepX=Math.min(8,28/(total-1)),stepY=Math.min(12,40/(total-1));
  cardStage.style.setProperty('--stack-step-x',`${stepX}px`);
  cardStage.style.setProperty('--stack-step-y',`${stepY}px`);
  cardStage.style.setProperty('--stack-overhang',`${behind*stepY}px`);
  const sheets=Array.from({length:behind},(_,i)=>{
    const sheet=document.createElement('div');
    sheet.className='stack-sheet';
    sheet.style.setProperty('--stack-depth',behind-i);
    return sheet;
  });
  cardStack.replaceChildren(...sheets);
}

function canFlipBinder(){
  return screen==='result'&&resultSource==='binder'&&binderReturn!==null&&!dialog.open;
}
function flipBinder(direction){
  const keys=binderReturn.keys??=binderReturn.getOrder();
  const current=keys.indexOf(personKey(viewed));
  const key=current<0?null:keys[current+direction];
  if(!key)return false;
  resetCardSwipe();
  renderPerson(loadCollectedPerson(key),'binder',false,binderReturn);
  mainViewport.scrollTop=0;
  binderSound('flip');
  return true;
}
function canAdvanceResult(){
  return screen==='result'&&resultSource!=='binder'&&!dialog.open&&
    !ctaRow.classList.contains('waiting')&&!cardStage.classList.contains('advancing');
}
function resetCardSwipe(settle=false){
  card.classList.toggle('swipe-reset',settle);
  card.classList.remove('swiping');
  for(const property of ['--swipe-x','--swipe-y','--swipe-angle'])card.style.removeProperty(property);
}
async function advanceResult(direction=-1){
  if(!canAdvanceResult())return;
  if(!revealQueue.length&&resultSource!=='home'){sfx('tick');prepareNext();return;}
  cardStage.classList.add('advancing');
  sfx(revealQueue.length?'flip':'tick');
  try{
    if(!motion.matches&&typeof card.animate==='function'){
      const start=getComputedStyle(card).transform;
      const exit=direction*(innerWidth+card.offsetWidth)/2;
      const slide=card.animate([
        {transform:start,opacity:1},
        {transform:`translate3d(${exit}px,16px,0) rotate(${direction*13}deg)`,opacity:0},
      ],{duration:220,easing:'cubic-bezier(.18,.65,.37,1)',fill:'forwards'});
      try{await slide.finished;}catch{}finally{slide.cancel();}
    }
  }finally{
    resetCardSwipe();
    cardStage.classList.remove('advancing');
    if(screen==='result'){
      if(revealQueue.length)renderPerson(revealQueue.shift(),'home',true);
      else prepareNext();
    }
  }
}
byId('againButton').addEventListener('click',()=>advanceResult());
{
  const view=views.result;
  let gesture=null,blockClickUntil=0;
  view.addEventListener('pointerdown',e=>{
    const browsing=canFlipBinder();
    if(!e.isPrimary||e.button!==0||(!browsing&&!canAdvanceResult()))return;
    blockClickUntil=0;
    resetCardSwipe();
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,horizontal:false,browsing};
  },{passive:true});
  window.addEventListener('pointermove',e=>{
    if(gesture?.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(!gesture.horizontal){
      if(Math.max(Math.abs(dx),Math.abs(dy))<9)return;
      if(Math.abs(dx)<=Math.abs(dy)*1.25){gesture=null;return;}
      gesture.horizontal=true;
    }
    if(motion.matches)return;
    card.classList.add('swiping');
    card.style.setProperty('--swipe-x',`${dx}px`);
    card.style.setProperty('--swipe-y',`${dy*.25}px`);
    card.style.setProperty('--swipe-angle',`${clamp(dx*.075,-12,12)}deg`);
  },{passive:true});
  const endSwipe=e=>{
    if(gesture?.id!==e.pointerId)return;
    const {x,y,horizontal,browsing}=gesture,dx=e.clientX-x,dy=e.clientY-y;
    gesture=null;
    const horizontalRelease=e.type==='pointerup'&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5;
    if(horizontal||horizontalRelease)blockClickUntil=performance.now()+400;
    if(horizontalRelease&&browsing&&canFlipBinder()){
      if(flipBinder(-Math.sign(dx)))return;
    }else if(horizontalRelease&&!browsing&&canAdvanceResult()){
      advanceResult(Math.sign(dx));
      return;
    }
    resetCardSwipe(horizontal);
  };
  window.addEventListener('pointerup',endSwipe,{passive:true});
  window.addEventListener('pointercancel',endSwipe,{passive:true});
  view.addEventListener('click',e=>{
    if(e.detail&&performance.now()<blockClickUntil){e.preventDefault();e.stopImmediatePropagation();}
  },true);
}
window.addEventListener('keydown',event=>{
  if(!canFlipBinder()||event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||
    event.target.closest?.('input,textarea,select,[contenteditable]'))return;
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();
  flipBinder(event.key==='ArrowLeft'?-1:1);
});
byId('resultBack').addEventListener('click',()=>{
  if(resultSource==='binder'){
    const origin=binderReturn;
    binderReturn=null;
    if(origin)tabScroll.binder=origin.scrollTop;
    showBinder();
    if(origin){
      const entry=byId('binderList').querySelector(`[data-person="${CSS.escape(origin.originKey)}"]`);
      (entry??byId(binderFilter?'favoritesTab':'allTab')).focus({preventScroll:true});
    }
    binderSound('nav');
    return;
  }
  sfx('nav');
  if(resultSource==='batch'&&typeof window.__onBatchPreviewBack==='function'){window.__onBatchPreviewBack();return;}
  prepareNext();
});
byId('homeButton').addEventListener('click',()=>{if(opening||chestBusy||screen==='home')return;sfx('nav');prepareNext();});
byId('binderButton').addEventListener('click',()=>{
  if(opening||chestBusy||screen==='binder')return;
  showBinder();binderSound('nav');
});
byId('allTab').addEventListener('click',()=>{binderFilter=false;binderPage=0;renderBinder();binderSound('tick');});
byId('favoritesTab').addEventListener('click',()=>{binderFilter=true;binderPage=0;renderBinder();binderSound('tick');});
tierFilter.addEventListener('click',event=>{
  const button=event.target.closest('[data-tier]');
  if(!button)return;
  const tier=Number(button.dataset.tier);
  binderTier=binderTier===tier?null:tier;binderPage=0;renderBinder();binderSound('tick');
});
byId('binderPager').addEventListener('click',event=>{const b=event.target.closest('[data-page]');if(!b||b.disabled)return;binderPage+=Number(b.dataset.page);renderBinder();mainViewport.scrollTop=0;tabScroll.binder=0;binderSound('tick');});
byId('binderList').addEventListener('click',event=>{
  const favorite=event.target.closest('[data-favorite]');
  if(favorite){
    const active=toggleFavorite(favorite.dataset.favorite,favorite);
    if(binderFilter&&!active){
      renderBinder();
      byId('favoritesTab').focus({preventScroll:true});
    }else{
      updateFavoriteButton(favorite,active);
      updateBinderCount();
    }
    return;
  }
  const entry=event.target.closest('[data-person]');
  if(entry){
    const originKey=entry.dataset.person;
    renderPerson(loadCollectedPerson(originKey),'binder',false,{
      originKey,getOrder:binderListOrder,scrollTop:mainViewport.scrollTop,
    });
    binderSound('flip');
  }
});
byId('favoriteButton').addEventListener('click',event=>{
  if(!viewed)return;
  toggleFavorite(personKey(viewed),event.currentTarget);
  favoriteState();
});
byId('soundButton').addEventListener('click',()=>{
  save.sound=!save.sound;storeSave();updateSound();counters();
  if(save.sound)sfx('tick');
  else if(AC)AC.suspend().catch(()=>{});
});
function cardTarget(event){
  if(event.target.closest('button'))return event.target;
  const x=event.clientX,y=event.clientY;
  let best=null,area=Infinity;
  for(const button of card.querySelectorAll('button')){
    const r=button.getBoundingClientRect();
    if(x>=r.left-3&&x<=r.right+3&&y>=r.top-3&&y<=r.bottom+3&&r.width*r.height<area){best=button;area=r.width*r.height;}
  }
  return best??event.target;
}
card.addEventListener('click',event=>{
  const target=cardTarget(event);
  if(target.closest('[data-more-tags]')){allTags();return;}
  if(target.closest('[data-life-rank]')){lifeDetails(viewed);return;}
  const tag=target.closest('[data-ability]');
  if(tag)abilityDetails(Number(tag.dataset.ability));
  const attribute=target.closest('[data-attribute]');
  if(attribute)attributeDetails(Number(attribute.dataset.attribute));
});
dialogPageExit.addEventListener('click',leaveDialogPage);
function isDialogBackdrop(event){
  if(event.target!==dialog)return false;
  const bounds=dialog.getBoundingClientRect();
  return event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom;
}
let backdropPointerPage=null;
dialog.addEventListener('pointerdown',event=>{
  backdropPointerPage=isDialogBackdrop(event)?dialogPage:null;
});
dialog.addEventListener('click',event=>{
  const startedOnPage=backdropPointerPage;
  backdropPointerPage=null;
  if(!isDialogBackdrop(event))return;
  if(dialogPage){
    if(dialogPage.dismissOnBackdrop&&startedOnPage===dialogPage)leaveDialogPage();
  }else if(dialogBack){
    const back=dialogBack;
    dialogBack=null;
    back();
  }else dialog.close();
});
dialog.addEventListener('click',event=>{const tag=event.target.closest('#dialogBody [data-ability]');if(tag){const fromList=!!event.target.closest('.all-tags');abilityDetails(Number(tag.dataset.ability),fromList?allTags:null);}});
// A detail opened from the full talent list steps back to the list instead of closing.
dialog.addEventListener('cancel',event=>{
  if(dialogPage){event.preventDefault();leaveDialogPage();}
  else if(dialogBack){event.preventDefault();const back=dialogBack;dialogBack=null;back();}
});
dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  dialogPage=null;
  dialogHistory.length=0;
  updateDialogPageExit();
  if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});
  finishBatchCharge();
});

if(!initPack3d())showPackFallback();
document.fonts?.load('750 16px Archive','1000亿分之一').then(()=>{paintPackTextures();wakePack();}).catch(()=>{});
document.documentElement.style.setProperty('--paper-tex',`url(${paperTexture(1)})`);
document.documentElement.style.setProperty('--desk-tex',`url(${paperTexture(.55)})`);
sizeFx();fx.hidden=true;
addEventListener('resize',()=>{sizeFx();wakePack();});
stage.addEventListener('pointerdown',wakePack,{capture:true});stage.addEventListener('pointerenter',wakePack);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wakePack();});
packWrap.classList.toggle('has-interacted',save.guideSeen);
setTear(progress);updateSound();counters();

/* ---------- next / next card button ---------- */
function updateAgain(source){
  const label=byId('againLabel'),dots=byId('againDots');
  byId('resultBack').style.visibility=source==='home'?'hidden':''; // cards from a pack move on with the button below or a swipe
  const multiCard=source==='home'&&revealTotal>1;
  byId('againButton').classList.toggle('pack-progress',multiCard);
  const progress=byId('resultProgress');
  progress.hidden=!multiCard;
  if(multiCard){
    const shown=revealTotal-revealQueue.length;
    progress.textContent=`${shown} / ${revealTotal}`;
    label.textContent=revealQueue.length?'下一张':'下一包';
    dots.innerHTML=revealTotal<=12?Array.from({length:revealTotal},(_,i)=>`<i class="${i<shown?'on':''}"></i>`).join(''):'';
    window.dispatchEvent(new CustomEvent('game:reveal-state',{detail:{source,shown,remaining:revealQueue.length,total:revealTotal}}));
    return;
  }
  label.textContent='下一包';dots.innerHTML='';
  window.dispatchEvent(new CustomEvent('game:reveal-state',{detail:{source,shown:1,remaining:0,total:1}}));
}

/* ---------- entries ---------- */
const ENTRY_ICONS={
  home:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7M5.5 9v11h13V9M9.5 20v-6h5v6"/></svg>`,
  binder:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="6.5" width="11" height="14" rx="1.8" transform="rotate(-8 9 13.5)"/><rect x="9.5" y="4" width="11" height="14" rx="1.8" transform="rotate(8 15 11)" fill="#1c1630"/><path d="M15.2 8.2l.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" stroke-width="1.1"/></svg>`,
  market:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5l1.6-5h12.8l1.6 5"/><path d="M4 9.5a2.67 2.67 0 0 0 5.33 0 2.67 2.67 0 0 0 5.34 0 2.67 2.67 0 0 0 5.33 0"/><path d="M5.5 12.5V20h13v-7.5"/><path d="M10 20v-4.5h4V20"/></svg>`,
  trophy:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 4h9v5a4.500 4.500 0 0 1-9 0z"/><path d="M7.500 5.500H4.500c0 3 1.200 4.600 3.400 5M16.500 5.500h3c0 3-1.200 4.600-3.400 5"/><path d="M12 13.500V17"/><path d="M8.500 20h7M9.500 17h5v3h-5z"/></svg>`,
  plaza:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.1"/><path d="M2.8 19v-1.3a4.4 4.4 0 0 1 4.4-4.4h3.6a4.4 4.4 0 0 1 4.4 4.4V19m.4-13.9a3.1 3.1 0 0 1 0 6m1.9 2.5a4.4 4.4 0 0 1 3.7 4.3V19"/></svg>`,
  gift:`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none"><rect x="4" y="10" width="16" height="11" rx="2" fill="#dd737d" stroke="#a34658" stroke-width=".8"/><rect x="2.5" y="7.5" width="19" height="4.5" rx="1.3" fill="#ee9b91" stroke="#a34658" stroke-width=".8"/><path d="M10 7.5h4V21h-4z" fill="#f6d57f"/><path d="M12 7.5C8 7.5 5.3 5.9 6.8 3.9 8.3 1.9 11 5 12 7.5Zm0 0c4 0 6.7-1.6 5.2-3.6C15.7 1.9 13 5 12 7.5Z" stroke="#c79538" stroke-width="1.6" stroke-linejoin="round"/><path d="M5.3 9h13.4" stroke="#fff" stroke-opacity=".35" stroke-linecap="round"/></svg>`,
};
for(const el of document.querySelectorAll('[data-entry]'))el.innerHTML=ENTRY_ICONS[el.dataset.entry];
const LEADERBOARD_TAB_KEY='100bcards-leaderboard-tab';
let lastLeaderboardTab;
try{lastLeaderboardTab=localStorage.getItem(LEADERBOARD_TAB_KEY);}catch{}
addTranslations({en:{'排行榜':'Ranks','等级榜':'Level','UR 收录榜':'UR','对战榜':'Battle','对战榜尚未开放。':'Battle rankings are not available yet.'}});
document.addEventListener('click',event=>{
  if(!event.target.closest('#homeLeaderboardButton, #marketLeaderboardButton'))return;
  const board=byId('dialogBody').querySelector('.leaderboard-view');
  if(!board||board.querySelector('[data-board="battle"]'))return;
  const tabs=board.querySelector('.leaderboard-tabs');
  const battle=document.createElement('button');
  battle.type='button';battle.dataset.board='battle';battle.setAttribute('aria-pressed','false');battle.textContent='对战榜';
  tabs.append(battle);
  const notice=document.createElement('p');
  notice.className='leaderboard-battle-notice';notice.setAttribute('role','status');notice.textContent='对战榜尚未开放。';
  tabs.after(notice);
  tabs.addEventListener('click',event=>{
    const tab=event.target.closest('[data-board]');
    if(!tab)return;
    lastLeaderboardTab=tab.dataset.board;
    const showBattle=tab===battle;
    board.classList.toggle('show-battle',showBattle);
    if(showBattle)tabs.querySelectorAll('[data-board]').forEach(button=>button.setAttribute('aria-pressed',String(button===tab)));
    try{localStorage.setItem(LEADERBOARD_TAB_KEY,lastLeaderboardTab);}catch{}
  });
  if(lastLeaderboardTab==='ur'||lastLeaderboardTab==='battle')tabs.querySelector(`[data-board="${lastLeaderboardTab}"]`).click();
});

/* ---------- market: the shelf resets on each quarter hour ---------- */
const SHELF_TIER={normal:0,blue:1,purple:2,gold:3};
function rollShelf(rng=Math.random){
  const offers=[],used=new Set();
  for(let i=0;i<6;i++){
    const cat=weighted(SHELF_WEIGHTS,rng);
    const pool=shelfKinds(cat),unused=pool.filter(k=>!used.has(k));
    // Reuse a kind once this tier has run out of distinct packs.
    const kind=pick(unused.length?unused:pool,rng);
    used.add(kind);
    offers.push(kind+':'+(cat==='normal'?(rng()<.5?3:5):cat==='blue'?3:kind==='mega'?10:1));
  }
  return offers;
}
function restock(market){
  market.offers=rollShelf();market.claimed=[];
}
function marketState(now=gameNow()){
  if(settlementTime===undefined&&drawMode()!=='local'){
    const market=drawMode()==='server'&&drawState?.market||save.market;
    if(drawMode()==='server'&&market?.slot!==slotKey(drawNow()))drawSync.refresh();
    return market??{slot:'',offers:[],claimed:[],goldClaimLevel:0,baseAt:0};
  }
  const slot=slotKey(now);
  const m=save.market??={slot:'',offers:[],claimed:[],goldClaimLevel:0,baseAt:0};
  if(m.slot!==slot||m.offers.length!==6){
    m.slot=slot;
    if(settlementTime===undefined){restock(m);storeSave();}
    else{m.offers=rollShelf(randomFor(shelfSlot(now),0x1f9d521d));m.claimed=[];}
  }
  return m;
}
// Legacy saves claimed one gold pack per ten levels, so recover the last milestone earned.
function readGoldClaimLevel(m){
  if(Number.isSafeInteger(m.goldClaimLevel)&&m.goldClaimLevel>=0)return m.goldClaimLevel;
  return Number.isSafeInteger(m.goldClaims)&&m.goldClaims>=0?m.goldClaims*10:0;
}
function goldNeed(m){
  // Continue above the last claimed milestone, including claims from the old schedule.
  return (Math.floor((m.goldClaimLevel??0)/10)+1)*10;
}
// five basic packs, taken again five minutes after each claim
function updateMarketDot(){
  const m=save.market??{};
  const shelfCount=m.slot===slotKey(Date.now())&&m.offers.length===6?m.offers.length-m.claimed.length:6;
  const free=(goldTaken(m)?0:1)+(baseLeft(m)?0:1)+shelfCount,button=byId('marketButton');
  let badge=button.querySelector('.entry-badge');
  if(!badge){badge=document.createElement('i');badge.className='entry-badge';button.querySelector('.entry-icon').appendChild(badge);}
  badge.textContent=free;badge.hidden=!free;button.classList.toggle('nudge',free>0);
}
setInterval(()=>{if(screen==='home')updateMarketDot();},60000);
let marketTimer=0;
function tickMarket(){
  const now=drawNow(),m=marketState(now);
  if(byId('marketGrid').dataset.slot!==m.slot){renderMarket(m);return;}
  const shelfEnd=(shelfSlot(now)+1)*SHELF_INTERVAL;
  const pad=s=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(v=>String(v).padStart(2,'0')).join(':');
  byId('marketTimer').innerHTML=`货架重置 <b>${pad(Math.ceil((shelfEnd-now)/1000))}</b>`;
  const left=baseLeft(m,now),box=byId('baseOffer');
  if(box&&box.classList.contains('taken')!==(left>0))renderBaseOffer();
  else if(left)byId('baseTimer').innerHTML=`重置 <b>${pad(Math.ceil(left/1000))}</b>`;
}
function renderBaseOffer(){
  const left=baseLeft(marketState(),drawNow());let box=byId('baseOffer');
  if(!box){box=document.createElement('div');box.id='baseOffer';byId('marketFree').after(box);}
  const oldCanvas=box.querySelector('canvas');
  if(oldCanvas)unmountMiniPack(oldCanvas);
  box.className='offer free base'+(left?' taken':'');
  box.innerHTML=`<div class="offer-pack"><canvas data-mini="${BASE_GIFT}" aria-hidden="true"></canvas></div><div class="free-side"><div class="offer-name">${packKind(BASE_GIFT).name}<span> ×${BASE_GIFT_N}</span></div><p class="market-timer free-timer" id="baseTimer">${left?'':'&nbsp;'}</p><button type="button" class="claim" data-base ${left?'disabled':''}>${left?'已领取':FREE_CLAIM_LABEL}</button></div>`;
  mountMiniPack(box.querySelector('canvas'),BASE_GIFT,1.1,.05);
}
function renderMarket(state=marketState()){
  const gold=goldTaken(state),free=byId('marketFree'),grid=byId('marketGrid');
  free.querySelectorAll('canvas').forEach(unmountMiniPack);
  grid.querySelectorAll('canvas').forEach(unmountMiniPack);
  free.innerHTML=`<div class="offer free famous-offer${gold?' locked':''}"><div class="offer-pack"><canvas data-mini="${MARKET_FREE}" aria-hidden="true"></canvas></div><div class="free-side"><div class="offer-name">${packKind(MARKET_FREE).name}</div><p class="market-timer free-timer" id="freeTimer">${goldNeed(state)}级可免费领取</p><button type="button" class="claim" data-free ${gold?'disabled':''}>${FREE_CLAIM_LABEL}</button></div></div>`;
  mountMiniPack(free.querySelector('canvas'),MARKET_FREE,.4,-.05);
  renderBaseOffer();
  grid.dataset.slot=state.slot;
  grid.innerHTML=state.offers.map((key,i)=>{
    const taken=state.claimed.includes(i),kind=packKind(key);
    return `<div class="offer shelf-${shelfOf(key)}${kind.famous?' famous-offer':''}${taken?' taken':''}" style="--i:${i}"><div class="offer-pack"><canvas data-mini="${key}" aria-hidden="true"></canvas></div><div class="offer-name">${kind.name}</div><button type="button" class="claim" data-claim="${i}" ${taken?'disabled':''}>${taken?'已领取':'领取'}</button></div>`;
  }).join('');
  grid.querySelectorAll('[data-mini]').forEach((c,i)=>mountMiniPack(c,c.dataset.mini,i*1.3,i%2?.06:-.06));
  tickMarket();
  updateMarketDot();
}
function animateMarketClaim(button,tier){
  const offer=button.closest('.offer');
  offer.classList.add('claiming');
  const r=offer.querySelector('.offer-pack').getBoundingClientRect();
  floatDots(r.x+r.width/2,r.y+r.height/2,tier,26,r.width*.4);
  return offer;
}
function claimGoldPack(button,state){
  if(goldTaken(state))return;
  state.goldClaimLevel=goldNeed(state);
  save.packs[MARKET_FREE]=(save.packs[MARKET_FREE]??0)+1;
  storeSave();sfx('claim');trophyBump('market');
  const offer=animateMarketClaim(button,SHELF_TIER.gold);
  button.disabled=true;
  byId('freeTimer').textContent=goldNeed(state)+'级可免费领取';
  setTimeout(()=>{
    offer.classList.remove('claiming');
    const locked=goldTaken(state);
    offer.classList.toggle('locked',locked);
    button.disabled=locked;
  },520);
  updateMarketDot();
}
function showMarket(){
  if(opening||chestBusy||screen==='market')return;
  sfx('nav');renderMarket();show('market');
  clearInterval(marketTimer);marketTimer=setInterval(()=>{if(screen==='market')tickMarket();else clearInterval(marketTimer);},1000);
}
byId('marketButton').addEventListener('click',showMarket);
byId('marketView').addEventListener('click',event=>{
  const button=event.target.closest('[data-claim],[data-free],[data-base]');
  if(!button||button.disabled)return;
  const state=marketState();
  if(drawMode()!=='local'){
    const claim='free' in button.dataset?'gold':'base' in button.dataset?'base':Number(button.dataset.claim);
    const slot=button.closest('#marketGrid')?.dataset.slot??state.slot;
    requestDraw('market',{claim,slot}).then(result=>{if(result){sfx('claim');renderMarket();queueDrawPresentation(result);}});
    return;
  }
  if('free' in button.dataset){claimGoldPack(button,state);return;}
  if('base' in button.dataset){
    if(baseLeft(state))return;
    state.baseAt=Date.now();save.packs[BASE_GIFT]=(save.packs[BASE_GIFT]??0)+BASE_GIFT_N;
    storeSave();sfx('claim');trophyBump('market');
    const offer=animateMarketClaim(button,0);
    button.disabled=true;button.textContent='已领取';
    setTimeout(()=>{offer.classList.add('taken');tickMarket();},520);
    updateMarketDot();return;
  }
  // The button may still represent the old shelf if a timer was delayed in the background.
  if(button.closest('#marketGrid').dataset.slot!==state.slot){renderMarket(state);return;}
  const i=Number(button.dataset.claim),key=state.offers[i];
  if(!key||state.claimed.includes(i))return;
  state.claimed.push(i);
  const k=key.split(':')[0];
  // Remember claimed name packs for saves carried back to the ad-supported build.
  if((k==='past'||k==='namesake')&&!save.freeUsed.includes(k))save.freeUsed.push(k);
  save.packs[key]=(save.packs[key]??0)+1;
  storeSave();sfx('claim');trophyBump('market');
  const offer=animateMarketClaim(button,SHELF_TIER[shelfOf(key)]??0);
  button.disabled=true;button.textContent='已领取';setTimeout(()=>offer.classList.add('taken'),520);
  if(packKind(key).ad==='first')byId('marketGrid').querySelectorAll('[data-claim]').forEach(b=>{if(!b.disabled&&state.offers[b.dataset.claim].split(':')[0]===k)b.innerHTML=claimLabel(state.offers[b.dataset.claim]);});
  updateMarketDot();
});

/* ---------- pack tray: the other packs wait in a shallow groove under the pack ---------- */
const tray=byId('tray'),trayWrap=byId('trayWrap');
var chestIncoming={}; // packs out of a chest that are still in the air
const shownCount=key=>Math.max(0,(save.packs[key]??0)-(chestIncoming[key]??0));
const packCountLabel=key=>'×'+shownCount(key);
function ownedPacks(){const keys=Object.keys(save.packs).filter(key=>save.packs[key]>0);return keys.includes('base:1')?['base:1',...keys.filter(k=>k!=='base:1')]:keys;}
const hasPack=()=>save.packs[save.currentPack]>0;
function renderTray(){
  const others=ownedPacks().filter(key=>key!==save.currentPack),wanted=new Set(others);
  const existing=new Map([...tray.children].map(slot=>[slot.dataset.pack,slot]));
  let added=false;
  trayWrap.hidden=false;trayWrap.classList.toggle('tray-none',!others.length);
  // A removed pack is the only canvas we discard. Existing canvases keep their GPU-rendered pixels.
  for(const [key,slot] of existing){if(wanted.has(key))continue;
    const canvas=slot.querySelector('canvas');unmountMiniPack(canvas);slot.remove();existing.delete(key);
  }
  for(let i=0;i<others.length;i++){
    const key=others[i];let slot=existing.get(key);
    if(!slot){
      slot=document.createElement('button');slot.type='button';slot.className='tray-pack tray-new';slot.setAttribute('role','listitem');slot.dataset.pack=key;
      slot.setAttribute('aria-label',packKind(key).name+' '+packCards(key)+'张');
      slot.innerHTML=`<span class="tray-art"><canvas data-mini="${key}" aria-hidden="true"></canvas></span><b class="tray-count"></b>`;
      // Existing slots never restart their entrance. New ones keep the original animation.
      slot.addEventListener('animationend',e=>{if(e.target===slot&&e.animationName==='tray-pack-in')slot.classList.remove('tray-new');});
      slot.addEventListener('animationend',e=>{if(e.target===slot&&e.animationName==='tray-landed')slot.classList.remove('landed');});
      tray.insertBefore(slot,tray.children[i]||null);
      mountMiniPack(slot.querySelector('canvas'),key,i*1.7,i%2?.07:-.07);added=true;
    }else if(tray.children[i]!==slot){tray.insertBefore(slot,tray.children[i]||null);}
    if(slot.style.getPropertyValue('--i')!==String(i))slot.style.setProperty('--i',i);
    const count=slot.querySelector('.tray-count'),label=packCountLabel(key),visibility=shownCount(key)?'':'hidden';
    if(count.textContent!==label)count.textContent=label;
    if(slot.style.visibility!==visibility)slot.style.visibility=visibility;
  }
  // No warming/texture upload/thumbnail reconstruction just because the player returns home.
  if(added)warmPackLabels(ownedPacks());
  renderPile();kickMini();
}
// how many of the floating pack are left, shown beside it
function renderPile(){
  const key=save.currentPack,total=shownCount(key),chip=byId('pileCount');
  chip.hidden=false;if(chip.textContent!=='×'+total)chip.textContent='×'+total;stage.classList.toggle('no-packs',total<1);
}
function syncCurrentPack(){
  if(!save.packs[save.currentPack]){const next=ownedPacks()[0]??'base:1';if(next!==save.currentPack){save.currentPack=next;storeSave();}} // the next pack in the tray takes the empty spot
  if(pack3d.packKey!==save.currentPack){pack3d.packKey=save.currentPack;paintPackTextures();wakePack();}
  renderTray();
}
let swapping=false;
tray.addEventListener('click',event=>{
  const item=event.target.closest('[data-pack]');
  if(!item||swapping||opening||grip||progress>0)return;
  const key=item.dataset.pack,old=save.currentPack,trayCanvas=item.querySelector('canvas');
  swapping=true;sfx('flip');
  try{
  const fromMini=[...miniPack.items].find(m=>m.canvas===trayCanvas)||{phase:0,roll:0},trayRect=trayCanvas.getBoundingClientRect();
  // state changes now; the pictures follow when the flight lands
  save.currentPack=key;storeSave();
  if(pending){parkPending();storeSave();}
  const reveal=()=>{stage.classList.remove('swapping');trayCanvas.style.visibility='';swapping=false;};
  // the clicked slot becomes the outgoing pack, in place, so nothing else in the tray moves
  item.dataset.pack=old;trayCanvas.dataset.mini=old;
  item.querySelector('.tray-count').textContent=packCountLabel(old);
  item.setAttribute('aria-label',packKind(old).name+' '+packCards(old)+'张');
  if(fromMini.canvas){fromMini.key=old;fromMini.drawnAt=null;kickMini();}
  pack3d.packKey=key;paintPackTextures();wakePack();renderPile();
  const toMini=fromMini;
  const ok=!motion.matches&&pack3d.ok&&runPackSwap({outKey:old,inKey:key,bigCanvas:pack3d.canvas,trayCanvas,trayRect,fromMini:{...fromMini},toMini,
    onStart:()=>{stage.classList.add('swapping');trayCanvas.style.visibility='hidden';},onEnd:reveal});
  if(!ok)reveal();
  }catch(e){console.warn('Pack selection interrupted',e);swap3d.finish?.();swapping=false;stage.classList.remove('swapping');trayCanvas.style.visibility='';try{syncCurrentPack();}catch{}}
});
syncCurrentPack();updateMarketDot();

/* ---------- sharing: a card becomes a sealed code, and a picture that carries the same code ---------- */
// ---- the picture: card art, name, the code, and a 12x12 mark that holds the code's bits ----
const GIFT_W=600,GIFT_H=800,MARK={x:186,y:470,cell:19,n:12};
function giftPicture(person,code,displayName=tr(nameOf(person))){
  const c=document.createElement('canvas');c.width=GIFT_W;c.height=GIFT_H;const g=c.getContext('2d');
  const tier=person.tier,F='system-ui,-apple-system,"PingFang SC","Noto Sans CJK SC",sans-serif';
  const TINT=[['#eef1f6','#c7cfdc','#5d6678'],['#8cc4ff','#2f6fe0','#163f99'],['#d2b0ff','#7a3fe0','#3f1a8f'],['#ffe08a','#f39a1c','#9a4e05'],null][tier];
  let bg;
  if(TINT){bg=g.createLinearGradient(0,0,GIFT_W*.4,GIFT_H);bg.addColorStop(0,TINT[0]);bg.addColorStop(1,TINT[1]);}
  else{bg=g.createLinearGradient(0,0,GIFT_W,GIFT_H);['#ff4f8b','#ffa02e','#ffe03a','#3ddc97','#38a8ff','#a35cff','#ff4f8b'].forEach((c,i,a)=>bg.addColorStop(i/(a.length-1),c));}
  g.fillStyle=bg;g.fillRect(0,0,GIFT_W,GIFT_H);
  if(tier>0){ // diagonal sheen bands so the rarity reads at a glance
    g.save();g.globalAlpha=tier===4?.28:.18;g.fillStyle='#ffffff';
    for(let i=-3;i<8;i++){g.beginPath();const x=i*120;g.moveTo(x,0);g.lineTo(x+46,0);g.lineTo(x+46-260,GIFT_H);g.lineTo(x-260,GIFT_H);g.closePath();g.fill();}
    g.restore();
  }
  const dark=TINT?TINT[2]:'#2a1450',light=tier>0;
  g.fillStyle=dark;g.fillRect(0,0,GIFT_W,14);g.fillRect(0,GIFT_H-14,GIFT_W,14);
  const art=document.createElement('canvas');pxPaint(art,pxBuild(person),0);
  g.fillStyle='#ffffff';g.fillRect(40,36,520,280);
  g.imageSmoothingEnabled=false;g.drawImage(art,48,44,504,264);
  g.strokeStyle=dark;g.lineWidth=4;g.strokeRect(46,42,508,268);
  g.textAlign='center';g.textBaseline='middle';
  g.shadowColor=light?'#00000055':'transparent';g.shadowBlur=light?6:0;g.shadowOffsetY=light?2:0;
  g.fillStyle=light?'#ffffff':'#231c3a';g.font=`800 40px ${F}`;g.fillText(displayName,GIFT_W/2,358,500);
  g.font=`900 30px ${F}`;g.fillText(`${RARITIES[tier].key} · ${person.score}`,GIFT_W/2,408);
  g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;
  // the mark: a dark frame, then bits (dark = 1)
  const {x,y,cell,n}=MARK,size=cell*n;
  g.fillStyle='#ffffff';g.fillRect(x-cell*2,y-cell*2,size+cell*4,size+cell*4);
  g.fillStyle='#000000';g.fillRect(x-cell,y-cell,size+cell*2,size+cell*2);
  g.fillStyle='#ffffff';g.fillRect(x,y,size,size);
  const data=giftSeal.bits(code);g.fillStyle='#000000';
  for(let i=0;i<n*n;i++){const bit=i<125?data[i]:(i%2);if(bit)g.fillRect(x+i%n*cell,y+Math.floor(i/n)*cell,cell,cell);}
  g.fillStyle=light?'#ffffff':'#231c3a';g.font='700 21px ui-monospace,Menlo,Consolas,monospace';g.fillText(code,GIFT_W/2,748);
  return c;
}
// Finds the mark anywhere in a picture (the saved image, a screenshot, a cropped or recompressed copy) and reads its bits.
function readGiftPicture(image){
  const w0=image.naturalWidth||image.width,h0=image.naturalHeight||image.height;if(!w0||!h0)return null;
  for(const limit of [1400,2400,800]){
    const k=Math.min(1,limit/Math.max(w0,h0)),w=Math.round(w0*k),h=Math.round(h0*k);
    const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});
    g.drawImage(image,0,0,w,h);
    const px=g.getImageData(0,0,w,h).data,lum=new Uint8Array(w*h),seen=new Uint8Array(w*h);
    for(let i=0;i<w*h;i++)lum[i]=px[i*4]*.3+px[i*4+1]*.59+px[i*4+2]*.11;
    const stack=new Int32Array(w*h);
    for(let start=0;start<w*h;start++){
      if(seen[start]||lum[start]>=70)continue;
      let top=0,x0=w,x1=0,y0=h,y1=0,count=0;stack[top++]=start;seen[start]=1;
      while(top){const p=stack[--top],x=p%w,y=(p-x)/w;count++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
        if(x>0&&!seen[p-1]&&lum[p-1]<70){seen[p-1]=1;stack[top++]=p-1;}if(x<w-1&&!seen[p+1]&&lum[p+1]<70){seen[p+1]=1;stack[top++]=p+1;}
        if(y>0&&!seen[p-w]&&lum[p-w]<70){seen[p-w]=1;stack[top++]=p-w;}if(y<h-1&&!seen[p+w]&&lum[p+w]<70){seen[p+w]=1;stack[top++]=p+w;}}
      const bw=x1-x0+1,bh=y1-y0+1;
      if(bw<56||Math.abs(bw-bh)>bw*.06||count<bw*bh*.2)continue;
      // a dark frame one cell thick around 12x12 cells
      const cw=bw/14,ch=bh/14,at=(cx,cy)=>{let s=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=Math.round(cx+dx*cw*.18),Y=Math.round(cy+dy*ch*.18);if(X>=0&&Y>=0&&X<w&&Y<h){s+=lum[Y*w+X];n++;}}return n?s/n:255;};
      let ring=0;for(let i=0;i<14;i++){ring+=at(x0+(i+.5)*cw,y0+ch/2)<110;ring+=at(x0+(i+.5)*cw,y1+1-ch/2)<110;ring+=at(x0+cw/2,y0+(i+.5)*ch)<110;ring+=at(x1+1-cw/2,y0+(i+.5)*ch)<110;}
      if(ring<52)continue;
      const list=[];for(let i=0;i<125;i++)list.push(at(x0+(1.5+i%12)*cw,y0+(1.5+Math.floor(i/12))*ch)<128?1:0);
      const code=giftSeal.fromBits(list);
      if(giftSeal.decode(code))return code;
    }
  }
  return null;
}
// ---- share ----
const shareButton=byId('shareButton');
shareButton.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="3.5" width="11" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5.5 7.5v11a2 2 0 0 0 2 2h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>分享</span>`;
let sharePicture=null;
shareButton.addEventListener('click',async()=>{
  if(!viewed)return;
  const key=personKey(viewed);
  if(isNamesakeCard(key))return;
  if(isGifted(key)){openDialog('分享','<p>只能分享自己打开卡包获得的卡片</p>');return;}
  let code;
  if(drawMode()!=='local'){
    const result=await requestDraw('share',{key});
    if(!result||!viewed||personKey(viewed)!==key)return;
    code=result.code;
    queueDrawPresentation(result);
  }else code=giftSeal.encode(viewed.id,viewed.age,save.cardWishes[key]??0);
  sharePicture=giftPicture(viewed,code,byId('personName').textContent);
  openDialog('分享',`<p class="share-sub">让其他人也拥有这张卡！</p><img class="share-picture" alt="" src="${sharePicture.toDataURL('image/png')}"><p class="share-code">${code}</p><div class="share-actions"><button type="button" class="claim" data-share="save">保存图片</button><button type="button" class="claim" data-share="copy" data-code="${code}">复制代码</button></div><p class="share-note">分享不会使你失去这张卡，其他人可以通过首页的礼物入口领取</p>`);
  trophyBump('shares');
});
async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true;}catch{}
  const area=document.createElement('textarea');area.value=text;area.style.cssText='position:fixed;opacity:0';dialog.appendChild(area);area.select();
  let ok=false;try{ok=document.execCommand('copy');}catch{}area.remove();return ok;
}
// Inside Claude the page is sandboxed and may only save through the host; elsewhere the share sheet or a plain download works.
let hostDownloads=null;
try{window.claude?.use?.('downloads').then(d=>{hostDownloads=d;},()=>{});}catch{}
function savePicture(canvas,button){
  const failed=()=>{button.textContent='长按图片保存';};
  canvas.toBlob(async blob=>{
    if(hostDownloads){
      for(const data of [blob,canvas.toDataURL('image/png')]){try{await hostDownloads.save({filename:'card.png',data});return;}catch(e){if(/declin|cancel|abort/i.test(String(e?.code??e?.name??e?.message)))return;}}
    }
    const file=new File([blob],'card.png',{type:'image/png'});
    try{if(navigator.canShare?.({files:[file]})){await navigator.share({files:[file]});return;}}catch(e){if(e?.name==='AbortError')return;}
    if(hostDownloads||window.self!==window.top){failed();return;} // a sandboxed frame silently drops plain downloads
    try{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='card.png';dialog.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}catch{failed();}
  },'image/png');
}
// ---- gift ----
// Gift quota/limit translations merged into /locales/*.js
const giftQuota=today=>`今日已领取 ${Math.min(today.count,GIFT_DAILY_LIMIT)} / ${GIFT_DAILY_LIMIT} 份礼物`;
let giftPending=null;
function openGift(){
  giftPending=null;
  openDialog('礼物',`<p class="gift-lead">领取其他人分享给你的卡！</p><textarea class="gift-input" id="giftInput" rows="2" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="粘贴代码"></textarea><div class="share-actions"><button type="button" class="claim" data-gift="photo">从相册导入</button><button type="button" class="claim" data-gift="claim">领取</button></div><p class="gift-quota" id="giftQuota">${giftQuota(giftToday())}</p><p class="gift-message" id="giftMessage" role="status"></p><input type="file" id="giftFile" accept="image/*" hidden>`);
}
function redeemGift(text){
  const say=t=>{byId('giftMessage').textContent=t;};
  const today=giftToday();
  byId('giftQuota').textContent=giftQuota(today);
  if(today.count>=GIFT_DAILY_LIMIT){say('今日礼物已领完');return;}
  const card=giftSeal.decode(text);
  let identity=null;try{identity=card&&identityOf(card.id);}catch{}
  if(!identity||card.age>identity.maxAge){say('无法识别');return;}
  const key=card.id+':'+card.age;
  if(save.keys.includes(key)){say('已拥有这张卡');return;}
  const person=applyWish(loadPerson(key),card.wish);
  giftPending={key,wish:card.wish,code:giftSeal.encode(card.id,card.age,card.wish)};
  sfx('flip');
  openDialog('礼物',`<img class="share-picture" alt="" src="${giftPicture(person,giftPending.code).toDataURL('image/png')}"><div class="share-actions"><button type="button" class="claim" data-gift="confirm">确认领取</button></div><p class="gift-quota">${giftQuota(today)}</p><p class="gift-message" id="giftMessage" role="status"></p>`);
}
async function confirmGift(button){
  const pending=giftPending;if(!pending||button.disabled)return;
  button.disabled=true;
  if(drawMode()!=='local'){
    const result=await requestDraw('gift',{code:pending.code});
    if(!result){button.disabled=false;return;}
    giftPending=null;
    queueDrawPresentation(result);
    dialog.close();revealQueue=[];renderPerson(drawCards(result)[0],'gift',true);
    return;
  }
  const today=giftToday();
  if(today.count>=GIFT_DAILY_LIMIT){byId('giftMessage').textContent='今日礼物已领完';return;}
  giftPending=null;
  const {key,wish}=pending;
  if(save.keys.includes(key)){byId('giftMessage').textContent='已拥有这张卡';return;}
  const base=loadPerson(key),person=applyWish(base,wish);
  save.keys.push(key);
  if(wish&&wish!==base.wishId)save.cardWishes[key]=wish;
  (save.gifted??=[]).push(key);
  today.count++;save.trophy.n.gifts=(save.trophy.n.gifts??0)+1;gainCardExp(person.tier,'gift',true);
  storeSave();counters();
  dialog.close();
  // the card arrives with the same rarity ceremony as a pack, minus the tearing; its exp flies in once the player is home
  revealQueue=[];renderPerson(loadCollectedPerson(key),'gift',true);
}
byId('giftButton').addEventListener('click',()=>{sfx('nav');openGift();});
dialog.addEventListener('click',event=>{
  const share=event.target.closest('[data-share]'),gift=event.target.closest('[data-gift]');
  if(share?.dataset.share==='copy')copyText(share.dataset.code).then(ok=>{share.textContent=ok?'已复制':'复制失败';});
  if(share?.dataset.share==='save'&&sharePicture)savePicture(sharePicture,share);
  if(gift?.dataset.gift==='claim')redeemGift(byId('giftInput').value);
  if(gift?.dataset.gift==='photo'){
    const today=giftToday();
    byId('giftQuota').textContent=giftQuota(today);
    if(today.count>=GIFT_DAILY_LIMIT){byId('giftMessage').textContent='今日礼物已领完';return;}
    byId('giftFile').click();
  }
  if(gift?.dataset.gift==='confirm')confirmGift(gift);
});
dialog.addEventListener('change',event=>{
  if(event.target.id!=='giftFile')return;
  const input=event.target,file=input.files?.[0];if(!file)return;
  const image=new Image(),url=URL.createObjectURL(file);
  input.value='';
  const active=()=>dialog.open&&byId('giftFile')===input;
  image.onload=()=>{
    URL.revokeObjectURL(url);
    if(!active())return;
    const code=readGiftPicture(image);
    if(code)redeemGift(code);else byId('giftMessage').textContent='无法识别';
  };
  image.onerror=()=>{URL.revokeObjectURL(url);if(active())byId('giftMessage').textContent='无法识别';};
  image.src=url;
});

/* ---------- level: cards and trophies charge a ten-cell bar; every level improves the odds of the ordinary packs ---------- */
const levelRow=byId('levelRow'),levelBar=byId('levelBar'),levelNum=byId('levelNum');
levelBar.innerHTML='<i></i>'.repeat(LEVEL_CELLS);
save.level.tints??=[];
const levelShown={lv:save.level.lv,charge:save.level.charge,tints:save.level.tints.slice()};
const EXP_NAMES=['普通卡','稀有卡','超稀有卡','SSR卡','UR卡'];
const EXP_BASE=[['#9aa6ba'],['#2f7bff'],['#8b4dff'],['#ff9412'],['#ff3d7f','#ff9f0a','#f5c400','#18c98f','#2f9bff','#a855f7']];
// every rarity flies in many shades of its own colour
const EXP_SHADES=EXP_BASE.map(list=>list.flatMap(c=>[mixHex(c,'#ffffff',.5),mixHex(c,'#ffffff',.25),c,c,mixHex(c,'#000000',.18),mixHex(c,'#000000',.34)]));
const EXP_FILL=['linear-gradient(180deg,#e6ebf3,#aab4c6)','linear-gradient(180deg,#8cc0ff,#2f6fe0)','linear-gradient(180deg,#c9a3ff,#7a3fe0)','linear-gradient(180deg,#ffd27a,#f08a12)','linear-gradient(90deg,#ff3d7f,#ff9f0a,#f5c400,#18c98f,#2f9bff,#a855f7)'];
let chargeQueue=[],chargeBusy=false,chargeEpoch=0,activeChargeItems=[];
let fastTrophyItems=[],fastTrophyRunning=false,trophyUpgradePending=false,trophyFlushTimer=0;
const cellTimers=new Map();
function clearTint(cell){clearTimeout(cellTimers.get(cell));cellTimers.delete(cell);cell.style.background='';cell.classList.remove('tint','ur');}
const paintCell=(cell,tier)=>{cell.classList.toggle('ur',tier===4);cell.style.background=tier===4?'':EXP_FILL[tier];}; // rainbow cells take the UR look from the stylesheet
// the market opens at level 2 and gifts at level 3
function renderDock(){
  let changed=!renderDock.ready;
  for(const [id,need] of [['marketButton',2],['giftButton',3]]){
    const el=byId(id),open=levelShown.lv>=need;
    if(el.hidden!==open)continue;
    changed=true;
    if(open&&renderDock.ready)el.classList.add('unlock');
    el.hidden=!open;
  }
  if(changed){layoutDock();renderDock.ready=true;}
}
function layoutDock(){
  const entries=document.querySelector('.home-entries');
  const visible=entries.querySelectorAll('.entry:not([hidden])').length;
  entries.style.gridTemplateColumns=`repeat(${visible},minmax(0,1fr))`;
  requestAnimationFrame(fitDock);
}
const LEADERBOARD_UNLOCK_LEVEL=3;
function renderLevel(){
  renderDock();renderChest();
  byId('homeLeaderboardButton').hidden=levelShown.lv<LEADERBOARD_UNLOCK_LEVEL;
  if(renderLevel.lastLv!==levelShown.lv){renderLevel.lastLv=levelShown.lv;levelNum.textContent=levelShown.lv+' 级';}
  [...levelBar.children].forEach((cell,i)=>{const on=i<levelShown.charge;cell.classList.toggle('on',on);if(!cellTimers.has(cell)){cell.classList.remove('tint');if(on)paintCell(cell,levelShown.tints[i]??0);else{cell.style.background='';cell.classList.remove('ur');}}});
}
// the save moves at once; the bar on screen catches up when the player is home
function expUnits(tier,now=gameNow()){
  return (LEVEL_CHARGE[tier]??0)*(save.buffs.aura?.until>now?2:1);
}
function recordLevelGain(count,now){
  const buffs=save.buffs;
  buffs.levels=recentLevelGains(buffs.levels,now);
  buffs.levels.push({at:now,count});
  if(buffs.levels.reduce((total,event)=>total+event.count,0)<STREAK_LEVELS)return;
  buffs.levels=[];
  buffs.streakUntil=Math.max(buffs.streakUntil,now+STREAK_TIME);
}
function gainExp(tier,now=gameNow(),trackBuffs=true){
  const L=save.level,before=L.lv,units=trackBuffs?expUnits(tier,now):(LEVEL_CHARGE[tier]??0);L.tints??=[];
  const up=()=>{L.charge=0;L.lv++;L.tints=[];save.chests=(save.chests??0)+1;}; // every level drops a chest
  for(let n=units;n>0;n--){if(L.charge>=LEVEL_CELLS)up();L.charge++;L.tints.push(tier);}
  if(L.charge>=LEVEL_CELLS)up();
  if(trackBuffs&&L.lv>before)recordLevelGain(L.lv-before,now);
  applyLevel();
  return units;
}
const chargeItem=(tier,units,from,name)=>({tier,units,from,label:(name??EXP_NAMES[tier])+' exp+'+units});
function gainCardExp(tier,source,animate,auraStartedAt){
  const now=gameNow(),units=gainExp(tier,now);
  if(tier===4&&source==='draw'){
    const startedAt=auraStartedAt??now;
    if((save.buffs.aura?.until??0)<=startedAt)save.buffs.aura={source,until:startedAt+DRAW_AURA_TIME};
  }
  if(animate)chargeQueue.push(chargeItem(tier,units,'pack'));
  return units;
}
function levelUpFx(){
  levelRow.classList.remove('up');void levelRow.offsetWidth;levelRow.classList.add('up');sfx('levelUp');
  const bar=levelBar.getBoundingClientRect(),num=levelNum.getBoundingClientRect(),cx=bar.x+bar.width/2,cy=bar.y+bar.height/2,gold=['#ffe9a6','#f6c84e','#ffffff','#8fe07a','#35b04f'];
  for(let i=0;i<LEVEL_CELLS;i++)emit(bar.x+bar.width*(i+.5)/LEVEL_CELLS,cy,7,{colors:gold,angle:-Math.PI/2,spread:Math.PI*1.2,speed:[90,360],life:[.6,1.3],size:[1.6,4],gravity:380,drag:1.6,delay:i*.018});
  ring(cx,cy,'#f6c84e',bar.width*.75,.8);ring(cx,cy,'#8fe07a',bar.width*1.1,1,.08);ring(num.x+num.width/2,num.y+num.height/2,'#ffe9a6',60,.7,.05);
  const splash=byId('levelSplash');splash.textContent=levelShown.lv+' 级';splash.classList.remove('go');void splash.offsetWidth;splash.classList.add('go');
}
function levelUnit(tier){ // one cell lights in the colour of what filled it, and turns green a second later
  if(levelShown.charge>=LEVEL_CELLS){levelShown.charge=0;levelShown.tints=[];levelShown.lv++;[...levelBar.children].forEach(clearTint);renderLevel();levelUpFx();}
  const cell=levelBar.children[levelShown.charge];levelShown.charge++;levelShown.tints.push(tier);
  clearTint(cell);cell.classList.add('on','tint');paintCell(cell,tier);
  cell.classList.remove('pop');void cell.offsetWidth;cell.classList.add('pop');
  cellTimers.set(cell,setTimeout(()=>{cellTimers.delete(cell);cell.classList.remove('tint');},1000)); // the glow fades, the colour stays
}
const CHARGE_T={burst:.42,gather:.34,hold:.26,depart:.42,fly:.5,gap:.5};
// card exp rises from the collection entry, trophy exp from the trophy entry
const expStack=[]; // one column of slots for both entries, so bubbles never overlap
function chargeSource(from){
  const r=byId(from==='pack'?'binderButton':'trophyButton').getBoundingClientRect();
  return {x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height,top:r.y};
}
function expBubble(item,src){ // a new bubble takes the lowest slot and lifts the ones before it
  const stack=expStack,el=document.createElement('div'),cut=item.label.lastIndexOf(' ');
  el.className='exp-tag t'+item.tier;el.innerHTML=`<i></i><span>${item.label.slice(0,cut)}</span><b>${item.label.slice(cut+1)}</b>`;
  document.body.appendChild(el);
  const half=el.offsetWidth/2+8;el.style.left=Math.max(half,Math.min(innerWidth-half,src.x))+'px';el.style.top=(src.top-8)+'px';
  stack.unshift(el);stack.forEach((bubble,i)=>bubble.style.setProperty('--slot',i));
  void el.offsetWidth;el.classList.add('in');
  item.el=el;item.stack=stack;
}
function expBubbleGone(item,quick){
  const el=item.el;if(!el)return;item.el=null;
  const i=item.stack.indexOf(el);if(i>=0)item.stack.splice(i,1);
  if(quick){el.remove();return;}
  el.classList.add('out');setTimeout(()=>el.remove(),460);
}
// Trophy text stays above its entry for the same reading time as card EXP.
const trophyTextItems=new Set();
function showTrophyText(item,src){
  const label={tier:item.tier,label:item.label};
  expBubble(label,src);label.el.classList.add('trophy-exp-tag');
  trophyTextItems.add(label);
  label.timer=setTimeout(()=>{
    trophyTextItems.delete(label);expBubbleGone(label);
  },(CHARGE_T.burst+CHARGE_T.gather+CHARGE_T.hold+CHARGE_T.depart)*1000);
}
function clearTrophyText(){
  for(const label of trophyTextItems){clearTimeout(label.timer);expBubbleGone(label,true);}
  trophyTextItems.clear();
  document.querySelectorAll('.trophy-exp-tag').forEach(el=>el.remove());
}
// the bar on screen is the save minus the exp still waiting to fly in, so nothing is played twice
function shownFromSave(){
  const L=save.level;let lv=L.lv,charge=L.charge,tints=(L.tints??=[]).slice();
  const pending=[...chargeQueue,...activeChargeItems,...dockCharges,...fastTrophyItems].filter(item=>!item.credited);
  for(const item of pending.reverse())for(let n=Math.max(0,(item.units??0)-(item.filled??0));n>0;n--){if(charge===0){if(lv<=1)break;lv--;charge=LEVEL_CELLS;tints=Array(LEVEL_CELLS).fill(0);}charge--;tints.pop();}
  levelShown.lv=lv;levelShown.charge=charge;levelShown.tints=tints;
}
// Trophy rewards are saved by gainExp once. Their fast visuals never block card exp.
function announceTrophyUpgrade(){
  if(!trophyUpgradePending||screen!=='home'||opening||grip)return;
  trophyUpgradePending=false;
  const before=levelShown.lv;
  // A trophy crossed a saved level boundary. Earlier earned card exp may still be in flight:
  // settle those units now as part of the same level, but let their original visuals finish.
  for(const item of [...chargeQueue,...activeChargeItems,...dockCharges,...fastTrophyItems]){
    item.credited=true;item.filled=item.units??0;
  }
  clearTimeout(levelSoon);levelSoon=null;
  for(const cell of levelBar.children)clearTint(cell);
  shownFromSave();renderLevel();
  if(levelShown.lv>before){
    levelFrom=levelFrom===null?before:Math.min(levelFrom,before);
    levelUpFx();levelUpDialog();levelFrom=levelShown.lv;
  }else if(levelFrom!==null){levelUpDialog();}
}
function flushTrophyExp(){
  if(batchChargePending||screen!=='home'||opening||typeof dockCharges==='undefined')return;
  if(!dockCharges.length&&!trophyUpgradePending)return;
  if(grip){if(!trophyFlushTimer)trophyFlushTimer=setTimeout(()=>{trophyFlushTimer=0;flushTrophyExp();},80);return;}
  clearTimeout(trophyFlushTimer);trophyFlushTimer=0;
  announceTrophyUpgrade();
  if(!dockCharges.length)return;
  const exp=dockCharges.splice(0);
  if(motion.matches){const before=levelShown.lv;shownFromSave();renderLevel();if(levelShown.lv>before){levelFrom??=before;levelUpFx();levelUpDialog();}return;}
  const now=performance.now(),src=chargeSource('dock');
  for(const item of exp){
    const units=item.units??0,count=Math.min(mobileRender?28:54,18+units*2),shades=EXP_SHADES[item.tier];
    item.start=now;item.filled=item.credited?units:0;item.arrived=0;
    item.parts=Array.from({length:count},(_,i)=>({sx:src.x+(Math.random()-.5)*src.w*.35,sy:src.y+(Math.random()-.5)*8,leave:CHARGE_T.depart*.5*i/count,bend:(Math.random()-.5)*110,size:(1.8+Math.random()*2.4)*(item.tier>=3?1.2:1),color:shades[Math.floor(Math.random()*shades.length)],star:i%3===0,hist:[],done:false}));
    showTrophyText(item,src);
    fastTrophyItems.push(item);
  }
  if(fastTrophyRunning)return;
  fastTrophyRunning=true;
  fxHooks.push(()=>{
    if(screen!=='home'){
      for(const item of fastTrophyItems)expBubbleGone(item,true);fastTrophyItems=[];fastTrophyRunning=false;shownFromSave();renderLevel();return false;
    }
    const time=performance.now();
    for(const item of fastTrophyItems){
      const t=(time-item.start)/1000,units=item.units??0;
      const cell=levelBar.children[Math.min(LEVEL_CELLS-1,levelShown.charge>=LEVEL_CELLS?0:levelShown.charge)].getBoundingClientRect(),tx=cell.x+cell.width/2,ty=cell.y+cell.height/2;
      for(const p of item.parts){
        if(p.done||t<p.leave)continue;
        const k=Math.min(1,(t-p.leave)/(CHARGE_T.fly*.5)),e=easeInOut(k),u=1-e;
        const cx=(p.sx+tx)/2+p.bend,cy=Math.min(p.sy,ty)-60-Math.abs(p.bend)*.3;
        const x=u*u*p.sx+2*u*e*cx+e*e*tx,y=u*u*p.sy+2*u*e*cy+e*e*ty,size=p.size*(1-.5*e);
        if(k>=1){p.done=true;item.arrived++;continue;}
        p.hist.push(x,y);if(p.hist.length>8)p.hist.splice(0,2);
        for(let h=0;h<p.hist.length-2;h+=2){const f=(h/2+1)/(p.hist.length/2);mote(p.hist[h],p.hist[h+1],size*f*.7,p.color,f*.35,false);}
        mote(x,y,size,p.color,Math.min(1,k*8),p.star);
      }
      const due=Math.floor(item.arrived/item.parts.length*units+1e-6);
      while(item.filled<due){item.filled++;levelUnit(item.tier);sfx('cell',(levelShown.charge+LEVEL_CELLS-1)%LEVEL_CELLS);}
      item.done=item.arrived>=item.parts.length;
    }
    fastTrophyItems=fastTrophyItems.filter(item=>!item.done);
    if(fastTrophyItems.length)return true;
    fastTrophyRunning=false;
    const before=levelShown.lv;shownFromSave();renderLevel();
    if(levelShown.lv>before){levelFrom??=before;levelUpFx();levelUpDialog();}
    return false;
  });
  startFx();
}
function playCharge(){
  flushTrophyExp();
  if(chargeBusy||opening)return; // a pack being torn: the exp waits until the player is back home
  if(!chargeQueue.length){if(levelFrom!==null&&levelDialog.hidden)levelUpDialog();return;} // a level-up skipped while opening fast is settled once the player is home
  levelFrom??=levelShown.lv;
  const settle=()=>{shownFromSave();renderLevel();checkTrophies();};
  if(motion.matches||screen!=='home'){chargeQueue=[];settle();levelUpDialog();return;}
  chargeBusy=true;const epoch=++chargeEpoch;
  if(save.level.lv>levelShown.lv)blockForLevel(true); // a level-up is coming: hold the player still until its window is closed
  const T=CHARGE_T,streamAt=T.burst+T.gather+T.hold,items=[];activeChargeItems=items;let clock=0;
  const take=()=>{const gap=chargeQueue.length>=3?T.gap*.35:T.gap; // a pile of exp at once (several trophies) streams in quicker
    while(chargeQueue.length){const item=chargeQueue.shift();items.push({...item,start:Math.max(clock,items.length?items.at(-1).start+gap:0),parts:null,done:false,filled:item.credited?item.units:0,arrived:0});}};
  const finish=()=>{if(epoch!==chargeEpoch)return;for(const item of items)expBubbleGone(item,true);activeChargeItems=[];chargeBusy=false;settle();if(chargeQueue.length)playCharge();else levelUpDialog();};
  take();
  let last=performance.now();
  fxHooks.push(()=>{
    if(epoch!==chargeEpoch)return false;
    const now=performance.now(),dt=Math.min(.1,(now-last)/1000);last=now; // real time, so a slow phone does not play it in slow motion
    clock+=dt;take();
    if(screen!=='home'){for(const item of items)expBubbleGone(item,true);activeChargeItems=[];chargeQueue=[];chargeBusy=false;settle();blockForLevel(false);return false;}
    const tipCell=levelBar.children[Math.min(LEVEL_CELLS-1,levelShown.charge>=LEVEL_CELLS?0:levelShown.charge)].getBoundingClientRect();
    const tx=tipCell.x+tipCell.width/2,ty=tipCell.y+tipCell.height/2; // particles home in on the live tip of the bar
    for(const item of items){
      const t=clock-item.start;if(t<0||item.done)continue;
      if(!item.parts){ // born: a burst out of the entry, and its bubble above it
        const src=chargeSource(item.from),units=item.units,count=Math.min(54,18+units*2),shades=EXP_SHADES[item.tier];
        item.parts=Array.from({length:count},(_,i)=>{const ang=-Math.PI/2+(Math.random()-.5)*2.4;return {sx:src.x+(Math.random()-.5)*src.w*.4,sy:src.y,vx:Math.cos(ang),vy:Math.sin(ang),reach:40+Math.random()*60,
          spin:(Math.random()<.5?-1:1)*(1.2+Math.random()*1.4),phase:Math.random()*TAU,orbit:.75+Math.random()*.55,
          size:(1.8+Math.random()*2.4)*(item.tier>=3?1.2:1),color:shades[Math.floor(Math.random()*shades.length)],star:i%3===0,
          leave:streamAt+T.depart*(i/count)+Math.random()*.05,bend:(Math.random()-.5)*120,hist:[],done:false};});
        item.count=count;
        expBubble(item,src);
      }
      const tag=item.el?.getBoundingClientRect();if(tag){item.gx=tag.x+tag.width/2;item.gy=tag.y+tag.height/2;item.gw=tag.width*.56;}
      if(t>=streamAt&&item.el&&!item.el.classList.contains('drain'))item.el.classList.add('drain');
      const gw=item.gw??50;
      for(const p of item.parts){
        if(p.done)continue;
        // 1 burst up and out, 2 settle into a ring around the bubble, 3 stream into the bar one after another
        const k1=Math.min(1,t/T.burst),e1=1-Math.pow(1-k1,3);
        const ax=p.sx+p.vx*p.reach*e1,ay=p.sy+p.vy*p.reach*e1;
        const ao=p.phase+t*p.spin*2.2,bx=item.gx+Math.cos(ao)*gw*p.orbit,by=item.gy+Math.sin(ao)*14*p.orbit;
        let x=ax,y=ay,size=p.size,alpha=Math.min(1,t*8);
        if(t>T.burst){const k2=Math.min(1,(t-T.burst)/T.gather),e2=k2*k2*(3-2*k2);x=ax+(bx-ax)*e2;y=ay+(by-ay)*e2;}
        if(t>p.leave){
          if(p.fx===undefined){p.fx=x;p.fy=y;}
          const k3=Math.min(1,(t-p.leave)/T.fly),e3=k3<.5?4*k3*k3*k3:1-Math.pow(-2*k3+2,3)/2;
          const cx=(p.fx+tx)/2+p.bend,cy=Math.min(p.fy,ty)-60-Math.abs(p.bend)*.3; // a curved path, a little different for each mote
          const u=1-e3;x=u*u*p.fx+2*u*e3*cx+e3*e3*tx;y=u*u*p.fy+2*u*e3*cy+e3*e3*ty;size=p.size*(1-.5*e3);
          if(k3>=1){p.done=true;item.arrived++;continue;}
        }
        p.hist.push(x,y);if(p.hist.length>10)p.hist.splice(0,2);
        for(let h=0;h<p.hist.length-2;h+=2){const f=(h/2+1)/(p.hist.length/2);mote(p.hist[h],p.hist[h+1],size*f*.7,p.color,alpha*f*.35,false);}
        mote(x,y,size,p.color,alpha*(.85+.15*Math.sin(clock*10+p.phase)),p.star);
      }
      // the bar fills as the stream lands, one cell per share of the motes
      const units=item.units,due=Math.floor(item.arrived/item.count*units+1e-6);
      while(item.filled<Math.min(units,due)){item.filled++;levelUnit(item.tier);sfx('cell',(levelShown.charge+LEVEL_CELLS-1)%LEVEL_CELLS);
        const c=levelBar.children[(levelShown.charge+LEVEL_CELLS-1)%LEVEL_CELLS].getBoundingClientRect();
        emit(c.x+c.width/2,c.y+c.height/2,6,{colors:EXP_SHADES[item.tier],spread:TAU,speed:[40,140],life:[.25,.5],size:[1,2.4],gravity:40,drag:3});}
      if(item.el&&item.parts.every(p=>p.done||p.fx!==undefined))expBubbleGone(item); // the bubble fades once its last mote has left
      if(item.arrived>=item.count){while(item.filled<units){item.filled++;levelUnit(item.tier);}item.done=true;expBubbleGone(item);}
    }
    // the bar is full: the level-up and its window come at once, without waiting for the rest of the exp
    if(levelShown.charge>=LEVEL_CELLS&&save.level.lv>levelShown.lv&&!levelSoon)levelSoon=setTimeout(()=>{
      levelSoon=null;if(screen!=='home'||levelShown.charge<LEVEL_CELLS)return;
      levelShown.charge=0;levelShown.tints=[];levelShown.lv++;[...levelBar.children].forEach(clearTint);renderLevel();levelUpFx();
      levelFrom??=levelShown.lv-1;levelUpDialog();levelFrom=levelShown.lv;
    },250);
    if(items.length&&items.every(item=>item.done)&&!chargeQueue.length){setTimeout(finish,1050);return false;}
  });
  startFx();
}
// while a level-up plays out, nothing else on the page can be touched
function blockForLevel(on){byId('levelBlock').hidden=true;} // only the visible upgrade window may intercept input
function recoverChargeFx(){
  clearTrophyText();
  if(!chargeBusy&&!fastTrophyRunning)return;
  fastTrophyItems=[];fastTrophyRunning=false;
  ++chargeEpoch;chargeBusy=false;chargeQueue=[];activeChargeItems=[];
  clearTimeout(levelSoon);levelSoon=null;
  for(const el of expStack)el.remove();expStack.length=0;
  document.querySelectorAll('.exp-tag').forEach(el=>el.remove());
  blockForLevel(false);
  try{shownFromSave();renderLevel();checkTrophies();levelUpDialog();}catch(e){console.warn('Level visual recovery interrupted',e);}
}
function oddsPct(weights,i){
  const p=100*weights[i]/weights.reduce((a,b)=>a+b,0);
  const rounded=p.toFixed(4);
  return p>0&&rounded==='0.0000'?'&lt;0.0001%':rounded+'%';
}
// the level-up window: where the player was, where they are, and what each rarity's odds became
let levelFrom=null,levelSoon=null,levelDialogFrom=null,levelDialogTo=null;
const levelDialog=byId('levelDialog');
function finishBatchCharge(){
  if(!batchChargePending||dialog.open||screen!=='home'||opening)return;
  batchChargePending=false;
  playCharge();
}
function levelUpDialog(){
  if(batchChargePending||screen!=='home'||opening||grip){blockForLevel(false);return;} // shown the next time the player is home
  const open=!levelDialog.hidden&&levelDialogFrom!==null,from=open?levelDialogFrom:levelFrom,to=levelShown.lv;levelFrom=null;
  if(from===null||to<=from){if(!open)blockForLevel(false);return;}
  if(open&&to===levelDialogTo)return; // already showing this
  levelDialogFrom=from;levelDialogTo=to;
  const before=levelWeights(from),after=levelWeights(to);
  byId('levelDialogBody').innerHTML=`<div class="lu-rays" aria-hidden="true"></div>
    <p class="lu-title">升级</p>
    <div class="lu-levels"><span class="lu-old">${from}</span><svg viewBox="0 0 40 16" aria-hidden="true"><path d="M2 8h30M26 2l8 6-8 6" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="lu-new">${to}</span><i>级</i></div>
    <div class="lu-rows">${RARITIES.map((r,i)=>{const a=oddsPct(before,i),b=oddsPct(after,i),up=after[i]/after.reduce((x,y)=>x+y,0)>before[i]/before.reduce((x,y)=>x+y,0);
      return `<div class="lu-row${a===b?' same':up?' up':' down'}" style="--i:${i}"><span class="rarity ${r.key}">${r.key}</span><span class="lu-a">${a}</span><svg viewBox="0 0 16 10" aria-hidden="true"><path d="M1 5h11M9 1.500l4 3.500-4 3.500" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/></svg><b class="lu-b">${b}</b></div>`;}).join('')}</div>
    <button type="button" class="lu-ok" id="levelDialogOk">太棒了！</button>`;
  if(!open){levelDialog.hidden=false;void levelDialog.offsetWidth;levelDialog.classList.add('in');sfx('levelParty');}
  byId('levelDialogOk').focus({preventScroll:true});
}
levelDialog.addEventListener('click',event=>{
  if(!event.target.closest('#levelDialogOk')&&event.target.closest('#levelDialogBody'))return;
  sfx('nav');levelDialogFrom=levelDialogTo=null;levelDialog.classList.remove('in');levelDialog.hidden=true;blockForLevel(false);
});
function showOdds(){
  const boosted=streakDeadline()>drawNow();
  const weights=boostRarityWeights(levelWeights(save.level.lv),boosted);
  sfx('nav');
  openDialog('抽卡几率',`<p class="odds-sub">${boosted?'基础包 · SR+ 加成中':'升级后提升'}</p><div class="odds">${RARITIES.map((r,i)=>`<div class="odds-row"><span class="rarity ${r.key}">${r.key}</span><b>${oddsPct(weights,i)}</b></div>`).join('')}</div><p class="odds-note">注意：清理浏览器记录可能会导致游戏进度丢失！</p>`);
}
byId('levelInfo').addEventListener('click',showOdds);
renderLevel();

/* ---------- level chest: one per level, each holds one random pack ---------- */
var levelChest=byId('levelChest'),chestBadge=byId('chestBadge'),chestSeen=null,chestBusy=false,chestUnlaunched=0;
// the chest counts the levels the bar has shown, not the ones still flying in
const chestShown=()=>Math.max(0,(save.chests??0)-Math.max(0,save.level.lv-levelShown.lv));
function renderChest(){
  if(!levelChest)return;
  const n=chestShown()+(chestUnlaunched||0);
  if(n===chestSeen)return;
  levelChest.classList.toggle('has',n>0);chestBadge.hidden=!n;chestBadge.textContent=n;
  if(chestSeen!==null&&n>chestSeen){levelChest.classList.remove('got');void levelChest.offsetWidth;levelChest.classList.add('got');setTimeout(()=>levelChest.classList.remove('got'),620);}
  chestSeen=n;
}
function chestPack(){
  let x=Math.random()*100,cat='base';
  for(const [c,w] of CHEST_ODDS){if((x-=w)<0){cat=c;break;}}
  if(cat==='base')return 'base:1';
  const pool=shelfKinds(cat),kind=pool[Math.floor(Math.random()*pool.length)];
  return kind+':'+(cat==='normal'?(Math.random()<.5?3:5):cat==='blue'?3:kind==='mega'?10:1); // the same sizes the market shelves use
}
// the pack rises out of the chest, spins, and flies down to where it will wait; several can be in the air at once
const chestFx={layer:null,flights:[],raf:0,queue:[],timer:0,nextAt:0};
const CHEST_T=1700,CHEST_GAP=500;
const chestTier=key=>key==='base:1'?0:SHELF_TIER[shelfOf(key)]??0;
function chestLayer(){
  if(chestFx.layer===null){try{chestFx.layer=swapLayer(true)||false;}catch(e){chestFx.layer=false;}}
  return chestFx.layer||null;
}
// Each flight owns exactly two textures, released as soon as that flight lands.
function chestTex(L,f){
  if(!f.tex){const gl=L.gl;f.tex=[];try{packLabelPair(f.key).forEach((c,i)=>{const t=gl.createTexture();if(!t)throw new Error('Chest texture unavailable');f.tex.push(t);gl.activeTexture(gl.TEXTURE0+i);uploadPackTexture(gl,t,c);});}catch(e){chestReleaseTex(f);throw e;}}
  return f.tex;
}
function chestReleaseTex(f){const L=chestFx.layer;if(f.tex&&L){const gl=L.gl;for(let i=0;i<f.tex.length;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,null);gl.deleteTexture(f.tex[i]);}}f.tex=null;}
function chestResetTex(){for(const f of chestFx.flights)chestReleaseTex(f);}
function chestWithFx(f,fn){const previous=chestEffectOwner;chestEffectOwner=f;try{return fn();}finally{chestEffectOwner=previous;}}
function chestReleaseFlight(f){chestReleaseTex(f);f.halo?.remove();f.img?.remove();f.halo=f.img=null;particles=particles.filter(p=>p.owner!==f);rings=rings.filter(r=>r.owner!==f);}
function chestHideLayer(){const L=chestFx.layer;if(L){L.canvas.hidden=true;L.canvas.width=L.canvas.height=1;}}
function chestDraw(L,rect,aspect,pose,f){
  const {gl,u,canvas}=L,dpr=canvas.width/innerWidth,pair=chestTex(L,f),key=f.key;
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,pair[0]);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pair[1]);
  const {yaw,pitch,roll}=pose,cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch),cz=Math.cos(roll),sz=Math.sin(roll);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.viewport(Math.round(rect.x*dpr),Math.round(canvas.height-(rect.y+rect.h)*dpr),Math.max(1,Math.round(rect.w*dpr)),Math.max(1,Math.round(rect.h*dpr)));
  gl.uniformMatrix3fv(u.uM,false,[cy*cz+sy*sx*sz,cx*sz,-sy*cz+cy*sx*sz,-cy*sz+sy*sx*cz,cx*cz,sy*sz+cy*sx*cz,sy*cx,-sx,cy*cx]);
  gl.uniform1f(u.uAspect,aspect);gl.uniform1f(u.uTear,0);gl.uniform1f(u.uKappa,.55);gl.uniform1f(u.uScale,pose.scale);gl.uniform1f(u.uTime,pose.time);
  gl.uniform3f(u.uGlow,0,0,0);gl.uniform1f(u.uPass,0);gl.uniform1f(u.uFly,0);gl.uniform1f(u.uAlpha,1);gl.uniform1f(u.uSpin,packSpin(key));
  gl.drawArrays(gl.TRIANGLES,0,6*44*72*2);
}
// where a pack lands: the floating pack when it is the one on show, otherwise its tray slot
function chestTarget(key){
  if(key!==save.currentPack){
    const canvas=tray.querySelector(`[data-pack="${CSS.escape(key)}"] canvas`);
    if(canvas){const r=canvas.getBoundingClientRect(),mini=[...miniPack.items].find(m=>m.canvas===canvas)||{phase:0,roll:0};return {rect:{x:r.x,y:r.y,w:r.width,h:r.height},pose:t=>miniPose(t,mini,0),slot:canvas.closest('[data-pack]')};}
  }
  const r=pack3d.canvas.getBoundingClientRect();return {rect:{x:r.x,y:r.y,w:r.width,h:r.height},pose:t=>bigPose(t),big:true};
}
const lerpBox=(a,b,e)=>({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e,w:a.w+(b.w-a.w)*e,h:a.h+(b.h-a.h)*e});
const chestEase=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,chestOut=x=>1-Math.pow(1-x,3);
function chestBurst(x,y,tier,big){ // blue and better packs make more of a show
  const colors=DOT_COLORS[tier];
  if(!tier){emit(x,y,big?18:14,{colors,spread:TAU,speed:[30,150],life:[.4,.9],size:[1,2.6],gravity:120,drag:2});return;}
  const k=big?1:.7;
  emit(x,y,Math.round((30+tier*28)*k),{colors,spread:TAU,speed:[60,220+tier*90],life:[.6,1.1+tier*.25],size:[1.2,3+tier*.5],gravity:60,drag:1.8});
  ripples(x,y,TIER_COLORS[tier],1+tier,(70+tier*40)*k,1+tier*.15,.12);
  if(tier>=3)emit(x,y,Math.round(40*k),{colors:['#fff6d0','#ffe9a6','#ffffff'],spread:TAU,speed:[160,420],life:[.4,.8],size:[.8,2],gravity:0,drag:2.6});
}
function chestLoop(now){
  try{chestLoopFrame(now);}catch(e){console.warn('Chest animation interrupted',e);cancelChestFlights();}
}
function chestLoopFrame(now){
  chestFx.raf=0;const L=chestFx.layer||null,t=now/1000;
  if(document.hidden||screen!=='home'||(L&&L.gl.isContextLost())){cancelChestFlights();return;}
  if(L){const {gl,canvas}=L;gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);}
  for(const f of chestFx.flights.slice()){
    const p=chestFly.forceP??Math.min(1,Math.max(0,(now-f.start)/CHEST_T)),to=chestTarget(f.key),goal=to.pose(t);
    if(p>=1){chestFx.flights.splice(chestFx.flights.indexOf(f),1);chestReleaseFlight(f);chestLand(f.key,to,f.tier);continue;}
    let r,aspect=.75;
    if(p<.32)r=lerpBox(f.from,f.mid,chestOut(p/.32));
    else if(p<.5){r={...f.mid,y:f.mid.y-Math.sin((p-.32)/.18*Math.PI)*6};if(!f.peak){f.peak=true;if(f.tier){chestWithFx(f,()=>chestBurst(r.x+r.w/2,r.y+r.h/2,f.tier,true));sfx('reveal',Math.min(4,f.tier+1));if(f.tier>=3){flash.className='flash '+RARITIES[3].key;void flash.offsetWidth;flash.classList.add('go');}}}}
    else{const e=chestEase((p-.5)/.5);r=lerpBox(f.mid,to.rect,e);r.x+=Math.sin(Math.PI*e)*Math.min(70,innerWidth*.15)*f.side;aspect=.75+(to.rect.w/to.rect.h-.75)*e;}
    const k=Math.max(0,(p-.5)/.5);
    if(f.halo){const s=r.w*(1.9+f.tier*.25)*(p<.5?Math.min(1,p/.3):1-.55*k);f.halo.style.transform=`translate(${r.x+r.w/2-s/2}px,${r.y+r.h/2-s/2}px)`;f.halo.style.width=f.halo.style.height=s+'px';}
    if(f.img){const scale=.82+.18*Math.abs(Math.cos(TAU*chestOut(p)));f.img.style.width=r.w+'px';f.img.style.height=r.h+'px';f.img.style.transform=`translate(${r.x}px,${r.y}px) scaleX(${scale}) rotate(${Math.sin(p*Math.PI)*10*f.side}deg)`;}else if(L){try{chestDraw(L,r,aspect,{yaw:goal.yaw*p+TAU*3*chestOut(p),pitch:goal.pitch*k,roll:goal.roll*k,scale:1.32+(goal.scale-1.32)*k,time:goal.time},f);}catch(e){chestReleaseTex(f);const img=document.createElement('img');img.className='chest-flight';img.alt='';img.src=packThumb(f.key);document.body.appendChild(img);f.img=img;}}
    if(f.tier&&Math.random()<.35+f.tier*.2)chestWithFx(f,()=>emit(r.x+r.w/2,r.y+r.h*.5,1+f.tier,{colors:DOT_COLORS[f.tier],spread:TAU,speed:[10,60],life:[.4,.9],size:[1,2.4+f.tier*.4],gravity:-20,drag:2,jitter:r.w*.3}));
  }
  if(L){if(chestFx.flights.length)L.canvas.hidden=false;else chestHideLayer();}
  if(chestFx.flights.length)chestFx.raf=requestAnimationFrame(chestLoop);
  else chestIdle();
}
function chestLand(key,to,tier){
  chestIncoming[key]=Math.max(0,(chestIncoming[key]??0)-1);
  if(to.slot){const c=to.slot.querySelector('.tray-count');c.textContent=packCountLabel(key);to.slot.style.visibility='';to.slot.classList.remove('landed');void to.slot.offsetWidth;to.slot.classList.add('landed');}
  else{if(pack3d.packKey!==save.currentPack)syncCurrentPack();else renderPile();}
  chestBurst(to.rect.x+to.rect.w/2,to.rect.y+to.rect.h/2,tier,!!to.big);
  sfx('flip');
}
function setChestLock(on){chestBusy=on;document.body.classList.toggle('chest-collecting',on);if(on)levelChest.setAttribute('aria-busy','true');else levelChest.removeAttribute('aria-busy');}
function chestIdle(){if(chestFx.flights.length||chestFx.queue.length||chestFx.timer)return;chestFx.nextAt=0;chestUnlaunched=0;if(chestBusy){setChestLock(false);renderChest();}}
// One batch scheduler: every queued pack starts 500ms after the previous launch.
function chestSchedule(){
  if(chestFx.timer||!chestFx.queue.length)return;
  const next=chestFx.queue[0],at=Math.max(next.earliest,chestFx.nextAt),wait=at-performance.now();
  if(wait>0){chestFx.timer=setTimeout(()=>{chestFx.timer=0;chestSchedule();},Math.ceil(wait));return;}
  chestFx.queue.shift();chestUnlaunched=Math.max(0,chestUnlaunched-1);
  try{renderChest();chestLaunch(next.key);}
  catch(e){console.warn('Chest launch interrupted',e);cancelChestFlights();return;}
  chestFx.nextAt=performance.now()+CHEST_GAP;chestSchedule();chestIdle();
}
function cancelChestFlights(){
  if(!chestBusy&&!chestFx.flights.length&&!chestFx.queue.length)return;
  if(chestFx.raf)cancelAnimationFrame(chestFx.raf);chestFx.raf=0;
  clearTimeout(chestFx.timer);chestFx.timer=0;chestFx.nextAt=0;
  for(const f of chestFx.flights)chestReleaseFlight(f);chestFx.flights.length=0;chestFx.queue.length=0;
  chestHideLayer();
  clearTimeout(chestLaunch.lid);levelChest.classList.remove('pop');chestIncoming={};chestUnlaunched=0;setChestLock(false);
  // All accepted rewards were already committed to the existing save before animation.
  renderTray();renderPile();renderChest();
}
function chestLaunch(key){
  if(screen!=='home'){chestIncoming[key]=Math.max(0,(chestIncoming[key]??0)-1);renderTray();renderPile();chestIdle();return;}
  const tier=chestTier(key),cr=levelChest.getBoundingClientRect(),cx=cr.x+cr.width/2,from={x:cx-11,y:cr.y+2,w:22,h:29};
  levelChest.classList.remove('pop');void levelChest.offsetWidth;levelChest.classList.add('pop');clearTimeout(chestLaunch.lid);chestLaunch.lid=setTimeout(()=>levelChest.classList.remove('pop'),500);
  sfx('claim');
  const flight={key,tier,halo:null,img:null,tex:null,start:performance.now(),from};
  chestWithFx(flight,()=>{emit(cx,cr.y+cr.height*.4,20+tier*14,{colors:DOT_COLORS[tier],angle:-Math.PI/2,spread:1.6,speed:[60,240+tier*60],life:[.5,1.1],size:[1.2,3.2],gravity:260,drag:1.8});
  if(tier)ripples(cx,cr.y+cr.height/2,TIER_COLORS[tier],tier,30+tier*12,.6,.1);});
  if(key!==save.currentPack&&!tray.querySelector(`[data-pack="${CSS.escape(key)}"]`))renderTray(); // a new kind gets its (still empty) slot now
  const L=motion.matches?null:chestLayer();
  if(motion.matches){chestReleaseFlight(flight);chestLand(key,chestTarget(key),tier);chestIdle();return;}
  if(L){const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);if(L.canvas.width!==w||L.canvas.height!==h){L.canvas.width=w;L.canvas.height=h;}L.canvas.style.filter=swapShadow(1);L.canvas.hidden=false;}
  let img=null;if(!L){img=document.createElement('img');img.className='chest-flight';img.alt='';img.src=packThumb(key);document.body.appendChild(img);}
  const n=chestFx.flights.length,mw=Math.min(170,innerWidth*.44),off=(n%3-1)*mw*.35; // packs in the air at once spread out a little
  let halo=null;if(tier){halo=document.createElement('i');halo.className='chest-halo t'+tier;document.body.appendChild(halo);}
  Object.assign(flight,{halo,img,start:performance.now(),mid:{x:innerWidth/2-mw/2+off,y:from.y+from.h+18+(n%2)*12,w:mw,h:mw/.75},side:n%2?-1:1});
  chestFx.flights.push(flight);
  if(!chestFx.raf)chestFx.raf=requestAnimationFrame(chestLoop);
}
function chestFly(){} // chestFly.forceP freezes every flight at one moment, for screenshots
async function openChest(){
  if(chestBusy||chestShown()<1||screen!=='home'||opening||grip||swapping||dialog.open||!levelDialog.hidden)return;
  const count=chestShown(),requestedAt=performance.now();
  setChestLock(true);chestUnlaunched=count;
  if(drawMode()!=='local'){
    const result=await requestDraw('chest',{count});
    if(!result){cancelChestFlights();return;}
    for(const [key,quantity] of Object.entries(result.packs)){
      chestIncoming[key]=(chestIncoming[key]??0)+quantity;
      for(let i=0;i<quantity;i++)chestFx.queue.push({key,earliest:requestedAt});
    }
    renderChest();renderPile();chestSchedule();queueDrawPresentation(result);
    return;
  }
  // Commit the full batch once, before animating, so a reload/background interruption cannot lose rewards.
  for(let i=0;i<count;i++){
    const key=chestPack();save.chests--;save.packs[key]=(save.packs[key]??0)+1;
    chestIncoming[key]=(chestIncoming[key]??0)+1;chestFx.queue.push({key,earliest:requestedAt});
  }
  storeSave();
  try{renderChest();if(pack3d.packKey!==save.currentPack||!save.packs[save.currentPack])syncCurrentPack();else renderPile();chestSchedule();}
  catch(e){console.warn('Chest batch interrupted',e);cancelChestFlights();}
}
levelChest.addEventListener('click',openChest);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTrophyText();swap3d.finish?.();if(grip){try{clearGrip();cancelTearFrame();clickBlocked=false;setTear(0);}catch(e){recoverPackInput();}}cancelChestFlights();clearTransientFx();clearMouthFx();clearTimeout(labelWarmTimer);}else{sizeFx();if(fxRunning&&!fxRaf){fxRunning=false;startFx();}if(screen==='home')wakePack();kickMini();}});
renderChest();

/* ---------- trophies: ladders of goals. Reaching a rung shows a banner; nothing to claim. ---------- */
const TROPHY_GRADES=[['#f6f8fb','#8d98ac'],['#6aa8ff','#1d4fc0'],['#b98cff','#5a2ac0'],['#ffb347','#c96a08'],['#ffffff','#7a3fe0']]; // white, blue, purple, orange, rainbow
var trophyReady=false;
const trophyFirstRun=!save.trophy||!save.trophy.n;
initTrophies();
function initTrophies(){const old=save.trophy??{};save.trophy={seen:old.seen??{},n:old.n??old.legacy??{},kinds:old.kinds??[],day:old.day??''};}
// a rung is [goal, grade]; grade 0 white, 1 blue, 2 purple, 3 orange, 4 rainbow. Hard goals start on a higher grade.
function resetTrophyAgg(){
  trophyAgg={count:0,firstKey:null,lastKey:null,tiers:[0,0,0,0,0],attr:[0,0,0,0,0,0],famous:0,old:0,now:0,elders:0,century:0,babies:0,gifted:0,genius:0,peak:0,hex:0,places:new Map(),roles:new Set(),talents:new Set(),eras:[0,0,0,0,0]};
}
function trophyCardMeta(key){
  let m=trophyMemo.get(key);
  if(!m){
    try{const p=loadPerson(key);m={tier:p.tier,place:p.place,birth:p.birth,era:TROPHY_ERAS.filter(y=>p.birth>=y).length,life:p.life,age:p.age,role:p.role,hist:!!p.historical,attr:p.attributes.map(a=>a.tier),low:Math.min(...p.attributes.map(a=>a.score)),tags:p.tags.map(t=>[t.i,t.tier])};}
    catch{m={tier:0,place:'',birth:0,era:2,life:0,age:999,role:'',hist:false,attr:[0,0,0,0,0,0],low:0,tags:[]};}
    trophyMemo.set(key,m);
  }
  return m;
}
function trophyStats(){
  const keys=save.keys;
  if(!trophyAgg||keys.length<trophyAgg.count||(trophyAgg.count>0&&(keys[0]!==trophyAgg.firstKey||keys[trophyAgg.count-1]!==trophyAgg.lastKey))){
    resetTrophyAgg();
  }
  const a=trophyAgg;
  for(let idx=a.count;idx<keys.length;idx++){
    const m=trophyCardMeta(keys[idx]);
    a.tiers[m.tier]++;
    a.places.set(m.place,(a.places.get(m.place)??0)+1);
    a.eras[m.era]++;
    a.roles.add(m.role);
    if(m.hist)a.famous++;
    if(m.birth<-5000)a.old++;
    if(m.birth>=1950)a.now++;
    if(m.life>=960)a.elders++;
    if(m.life>=1200)a.century++;
    if(m.age<12)a.babies++;
    m.attr.forEach((t,i)=>{if(t>=1)a.attr[i]++;});
    if(m.attr.some(t=>t>=3))a.peak++;
    if(m.low>=60)a.hex++;
    if(m.tags.length>=3)a.gifted++;
    for(const [i,t] of m.tags){a.talents.add(i);if(t>=3)a.genius++;}
  }
  a.count=keys.length;
  a.firstKey=keys.length?keys[0]:null;
  a.lastKey=keys.length?keys[keys.length-1]:null;
  return {
    tiers:a.tiers.slice(),
    attr:a.attr.slice(),
    famous:a.famous,old:a.old,now:a.now,elders:a.elders,century:a.century,babies:a.babies,
    gifted:a.gifted,genius:a.genius,peak:a.peak,hex:a.hex,total:0,
    places:a.places.size,
    placeMax:a.places.size?Math.max(...a.places.values()):0,
    eraMin:Math.min(...a.eras),
    roles:a.roles.size,
    talents:a.talents.size,
  };
}
function trophyStates(){
  const stats=trophyStats(),state=track=>{
    const value=track.value(stats)||0,reached=track.steps.filter(([n])=>value>=n).length;
    if(track.retired){
      if(!reached)return null;
      track={...track,steps:track.steps.slice(0,reached)};
    }
    const done=reached>=track.steps.length,level=Math.min(reached,track.steps.length-1),target=stepGoal(track,level);
    return {track,value,reached,done,level,target,ratio:done?1:Math.min(1,value/target)};
  };
  const rest=TROPHY_TRACKS.filter(t=>t.id!=='total').map(state).filter(Boolean);
  stats.total=rest.reduce((n,s)=>n+s.reached,0);
  return [...rest,state(TROPHY_TRACKS.find(t=>t.id==='total'))];
}
let cupSeq=0;
const cupIcon=level=>{
  const g=Math.min(Math.max(level,0),TROPHY_GRADES.length-1),rainbow=g===4,id='cupg'+(++cupSeq),[a,b]=TROPHY_GRADES[g],fill=rainbow?`url(#${id})`:a,line=rainbow?'#8a63d2':b;
  // rainbow cups use the UR look: the holo colours slide across, with a sweep of light
  const defs=rainbow?`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0" spreadMethod="repeat">${['#ff3d7f','#ff9f0a','#f5c400','#18c98f','#2f9bff','#a855f7','#ff3d7f'].map((c,i)=>`<stop offset="${(i/6).toFixed(3)}" stop-color="${c}"/>`).join('')}<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="-1 0" dur="2.6s" repeatCount="indefinite"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".46" stop-color="#fff" stop-opacity=".72"/><stop offset=".52" stop-color="#fff" stop-opacity=".25"/><stop offset=".66" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1.2 0;1.2 0" keyTimes="0;.6;1" dur="2.6s" repeatCount="indefinite"/></linearGradient></defs>`:'';
  const bowl='M9 5h14v7a7 7 0 0 1-14 0z',base='M11.200 23h9.600a1.200 1.200 0 0 1 1.200 1.200v1.200a1.200 1.200 0 0 1-1.200 1.200h-9.600a1.200 1.200 0 0 1-1.200-1.200v-1.200a1.200 1.200 0 0 1 1.200-1.200z';
  const shine=rainbow?`<path d="${bowl}" fill="url(#${id}s)"/><path d="${base}" fill="url(#${id}s)"/>`:'';
  return `<svg class="cup${rainbow?' rainbow':''}" viewBox="0 0 32 32" aria-hidden="true">${defs}<path d="M9 7H5.500c0 4 1.600 6.400 4.600 6.900M23 7h3.500c0 4-1.600 6.400-4.600 6.900" fill="none" stroke="${line}" stroke-width="2" stroke-linecap="round"/><path d="${bowl}" fill="${fill}" stroke="${line}" stroke-width="1"/><path d="M14.200 18.500h3.600l.7 4.500h-5z" fill="${line}"/><path d="${base}" fill="${fill}" stroke="${line}" stroke-width="1"/>${shine}<path d="M12 7.500v4.500a4 4 0 0 0 1.600 3.200" fill="none" stroke="#ffffffc0" stroke-width="1.400" stroke-linecap="round"/></svg>`;
};
// ---- banner ----
const trophyBanner=byId('trophyBanner'),trophyList=byId('trophyList');
let bannerQueue=[],bannerBusy=false;var dockCharges=[];
function syncTrophyCupMotion(root){
  for(const cup of root.querySelectorAll('.cup.rainbow')){
    if(motion.matches){cup.pauseAnimations();cup.setCurrentTime(0);}
    else cup.unpauseAnimations();
  }
}
motion.addEventListener('change',()=>{
  syncTrophyCupMotion(trophyBanner);
  syncTrophyCupMotion(trophyList);
});
// trophies charge the level bar too: from the banner when the player is home, otherwise from the trophy entry on the way back
function dockToQueue(){flushTrophyExp();}
function nextBanner(){
  if(bannerBusy||!bannerQueue.length)return;
  const {track,level}=bannerQueue.shift();bannerBusy=true; // notification timing is independent of experience
  trophyBanner.innerHTML=`${cupIcon(stepGrade(track,level))}<span class="tb-text"><b>${track.name}</b><i>${track.goal(stepGoal(track,level))}</i></span>`;
  trophyBanner.hidden=false;syncTrophyCupMotion(trophyBanner);
  if(!motion.matches)void trophyBanner.offsetWidth;
  trophyBanner.classList.add('in');sfx('fav');
  // 官方基线时序见 index.html:15892–15897，停留 2600ms，退场 420ms。
  setTimeout(()=>{trophyBanner.classList.remove('in');setTimeout(()=>{trophyBanner.hidden=true;bannerBusy=false;nextBanner();},420);},2600);
}
trophyBanner.addEventListener('click',()=>{if(!opening&&(screen!=='result'||!revealQueue.length))showTrophies();});
function settleTrophies(quiet,trackBuffs=true){
  const states=trophyStates(),awards=[];
  let changed=false;
  for(const {track,reached} of states){
    const seen=save.trophy.seen[track.id]??0;
    if(reached<=seen)continue;
    save.trophy.seen[track.id]=reached;
    changed=true;
    if(quiet)continue;
    for(let step=seen;step<reached;step++){
      const tier=stepGrade(track,step),before=save.level.lv,units=gainExp(tier,gameNow(),trackBuffs);
      awards.push({track,step,tier,units,levelUp:save.level.lv>before,last:step===reached-1});
    }
  }
  return {states,awards,changed};
}
function checkTrophies(quiet=false){
  if(!trophyReady)return null;
  if(drawMode()!=='local'){const states=trophyStates();if(screen==='trophy')renderTrophies(states);return states;}
  const {states,awards,changed}=settleTrophies(quiet);
  for(const {track,step,tier,units,levelUp,last} of awards){
    if(levelUp)trophyUpgradePending=true;
    dockCharges.push(chargeItem(tier,units,'dock','奖杯'));
    if(last)bannerQueue.push({track,level:step});
  }
  if(changed){storeSave();renderBuffs();nextBanner();flushTrophyExp();}
  if(screen==='trophy')renderTrophies(states);
  return states;
}
function trophyBump(field){if(!trophyReady||drawMode()!=='local')return;save.trophy.n[field]=tn(field)+1;storeSave();checkTrophies();}
function trophyDay(){ // called when a pack is opened
  const today=settlementTime===undefined?dayKey():settlementWallTime(settlementTime).slice(0,10),t=save.trophy;
  if(!t?.n||t.day===today)return;
  const y=new Date();y.setDate(y.getDate()-1);
  const yesterday=settlementTime===undefined?dayKey(y):settlementWallTime(settlementTime-86400000).slice(0,10);
  t.n.streak=t.day===yesterday?tn('streak')+1:1;t.day=today;
}
function trophyOnPack(packKey,people){ // counted at the tear; banners wait for the last card
  const t=save.trophy;if(!t?.n)return;
  const name=String(packKey).split(':')[0],kind=packKind(packKey),n=t.n,add=k=>{n[k]=(n[k]??0)+1;};
  if(!t.kinds.includes(name))t.kinds.push(name);
  if(packCards(packKey)===10)add('ten');if(kind.shelf==='gold')add('gold');if(kind.shelf==='blue'||kind.shelf==='purple')add('blue');
  if(people.filter(p=>p.tier>=2).length>=2)add('twin');
  if(people.every(p=>p.tier===0)){add('dry');n.dryMax=Math.max(n.dryMax??0,n.dry);n.hot=0;}else{add('hot');n.hotMax=Math.max(n.hotMax??0,n.hot);n.dry=0;}
  const h=settlementTime===undefined?new Date().getHours():Number(settlementWallTime(settlementTime).slice(11,13));
  if(h<5)add('night');else if(h<8)add('dawn');
}
// ---- the trophy screen ----
const TROPHY_GROUPS=[
  {id:'growth',title:'成长里程碑',tracks:['level','total','cards']},
  {id:'rarity',title:'稀有度收集',tracks:['r','sr','ssr','ur','rainbow']},
  {id:'packs',title:'开包与市场',tracks:['open','kinds','ten','gold','blue','twin','hot','dry','night','dawn','streak','market']},
  {id:'traits',title:'属性与天赋',tracks:['talents','gifted','genius','peak','hex','body','mind','joy','fame','looks','luck']},
  {id:'archive',title:'档案与分享',tracks:['past','namesake','fav','shares','gifts']},
  {id:'people',title:'人物收集',tracks:[]},
  {id:'legacy',title:'旧版记录',tracks:[]},
];
addTranslations({en:{'成长里程碑':'Milestones','稀有度收集':'Card rarities','开包与市场':'Packs & market',
  '属性与天赋':'Traits & talents','档案与分享':'Cards & sharing','人物收集':'People','旧版记录':'Legacy trophies'}});
function trophyProgress(states,label){
  const got=states.reduce((n,s)=>n+s.reached,0),all=states.reduce((n,s)=>n+s.track.steps.length,0);
  const percent=all?Math.floor(got*100/all):0;
  return {
    count:`<b>${got}</b> / ${all} <span>${percent}%</span>`,
    bar:`<progress class="trophy-progress" value="${got}" max="${all||1}" aria-labelledby="${label}" aria-valuetext="${got} / ${all} (${percent}%)"></progress>`,
  };
}
function renderTrophies(states=trophyStates()){
  const groups=new Map(TROPHY_GROUPS.map(group=>[group.id,[]]));
  for(const state of states){
    const {track}=state;
    const id=track.retired?'legacy':TROPHY_GROUPS.find(group=>group.tracks.includes(track.id))?.id??'people';
    groups.get(id).push(state);
  }
  const total=trophyProgress(states,'trophyTitle');
  byId('trophyCount').innerHTML=total.count;
  trophyList.innerHTML=total.bar+TROPHY_GROUPS.map(({id,title})=>{
    const rows=groups.get(id);
    if(!rows.length)return '';
    rows.sort((a,b)=>a.done-b.done||b.ratio-a.ratio||b.reached-a.reached);
    const label=`trophy-group-${id}`,progress=trophyProgress(rows,label);
    const cards=rows.map((s,i)=>{
      const {track}=s,pips=track.steps.map((_,k)=>`<i class="${k<s.reached?'on':''}"></i>`).join('');
      return `<div class="trophy-row${s.done?' done':''}${s.reached?'':' none'}" data-track="${track.id}" style="--i:${Math.min(i,14)}">${cupIcon(stepGrade(track,s.reached-1))}<div class="t-main"><div class="t-head"><b>${track.name}</b><span class="t-pips" aria-hidden="true">${pips}</span></div><div class="t-goal">${track.goal(s.target)}</div>${s.done?'':`<div class="t-bar"><i style="width:${Math.round(s.ratio*100)}%"></i></div>`}</div>${s.done?'':`<span class="t-num">${number(Math.min(s.value,s.target))}/${number(s.target)}</span>`}</div>`;
    }).join('');
    return `<section class="trophy-group" aria-labelledby="${label}"><header class="trophy-group-head"><h3 id="${label}">${title}</h3><div class="trophy-count">${progress.count}</div>${progress.bar}</header>${cards}</section>`;
  }).join('');
  syncTrophyCupMotion(trophyList);
}
function showTrophies(){
  if(opening||chestBusy||screen==='trophy')return;
  sfx('nav');show('trophy');renderTrophies(checkTrophies());
}
byId('trophyButton').addEventListener('click',showTrophies);
document.body.dataset.screen??=screen;
trophyReady=true;
checkTrophies(trophyFirstRun);
if(!save.draws&&!save.keys.length&&pending&&pending.tier>0&&!packKind(save.currentPack).famous){pending=null;save.pending=null;createPending();}
if(!save.sound){save.sound=true;storeSave();}
document.addEventListener('keydown',event=>{if(event.key==='Tab')document.body.classList.add('kbd');});document.addEventListener('pointerdown',()=>document.body.classList.remove('kbd'));

/* Batch lock is intentionally active only for the chest collection sequence. */
{
  const stop=e=>{if(chestBusy&&e.isTrusted){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();}};
  for(const type of ['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','click','dblclick','contextmenu','wheel','keydown','keyup'])
    document.addEventListener(type,stop,{capture:true,passive:false});
}
/* Mobile home buttons: dispatch one click at touch-end, instead of depending on Safari's delayed/suppressed compatibility click. */
{
  const selector='#homeView button:not(#pouch),#soundButton,#sharedDock button';
  let tap=null,lastTap=null;
  const eligible=b=>b instanceof HTMLButtonElement&&!b.disabled&&!b.closest('[hidden]')&&getComputedStyle(b).visibility==='visible';
  document.addEventListener('touchstart',e=>{
    tap=null;if(chestBusy||!Object.prototype.hasOwnProperty.call(tabIds,screen)||dialog.open||!levelDialog.hidden||e.touches.length!==1)return;
    const b=e.target.closest?.(selector);if(!eligible(b))return;
    const t=e.changedTouches[0];if(t)tap={b,id:t.identifier,x:t.clientX,y:t.clientY};
  },{capture:true,passive:true});
  document.addEventListener('touchmove',e=>{
    if(!tap)return;const t=[...e.touches].find(t=>t.identifier===tap.id);
    if(e.touches.length!==1||!t||Math.hypot(t.clientX-tap.x,t.clientY-tap.y)>14)tap=null;
  },{capture:true,passive:true});
  document.addEventListener('touchcancel',()=>{tap=null;},{capture:true,passive:true});
  document.addEventListener('touchend',e=>{
    const a=tap;tap=null;if(!a||chestBusy||!Object.prototype.hasOwnProperty.call(tabIds,screen)||dialog.open||!levelDialog.hidden||e.touches.length||!eligible(a.b))return;
    const t=[...e.changedTouches].find(t=>t.identifier===a.id);if(!t||Math.hypot(t.clientX-a.x,t.clientY-a.y)>14)return;
    const r=a.b.getBoundingClientRect();if(t.clientX<r.left-8||t.clientX>r.right+8||t.clientY<r.top-8||t.clientY>r.bottom+8)return;
    if(e.cancelable)e.preventDefault();
    lastTap={b:a.b,at:performance.now()};a.b.click();
  },{capture:true,passive:false});
  document.addEventListener('click',e=>{
    if(e.isTrusted&&lastTap&&performance.now()-lastTap.at<750&&e.target.closest?.(selector)===lastTap.b){lastTap=null;if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();}
  },{capture:true});
}
/* Game-only gesture guard: native single-finger taps/scroll remain untouched. */
{
  const stopDefault=e=>{if(e.cancelable)e.preventDefault();};
  for(const event of ['gesturestart','gesturechange','gestureend'])document.addEventListener(event,stopDefault,{capture:true,passive:false});
  for(const event of ['touchstart','touchmove'])document.addEventListener(event,e=>{if(e.touches.length>1)stopDefault(e);},{capture:true,passive:false});
}

/* ---------- the language button and switching ---------- */
const paintLangButton=()=>{byId('langButton').innerHTML=LANG_ICON+`<span>${LANGS.find(([c])=>c===LANG)?.[1]??''}</span>`;};
const paintAboutButton=()=>{
  const button=byId('aboutButton');
  button.innerHTML=icon('info');
  button.setAttribute('aria-label',tr('关于'));
};
// About I18N merged into /locales/en.js
document.addEventListener('langchange',paintLangButton);
document.addEventListener('langchange',paintAboutButton);
function showAbout(){
  if(typeof window.__onShowAbout==='function'&&window.__onShowAbout()===true)return;
  openDialog('关于',`<nav class="about-links">
    <a class="about-nav" href="/privacy" target="_blank" rel="noopener"><span class="about-nav-icon">${icon('shield')}</span><span>隐私政策</span><span class="about-chevron" aria-hidden="true">›</span></a>
    <a class="about-nav" href="/contact" target="_blank" rel="noopener"><span class="about-nav-icon">${icon('mail')}</span><span>联系</span><span class="about-chevron" aria-hidden="true">›</span></a>
  </nav>`);
}
byId('aboutButton').addEventListener('click',()=>{
  sfx('nav');
  showAbout();
});
byId('langButton').addEventListener('click',()=>{
  sfx('nav');
  openDialog('语言',`<div class="lang-list">${LANGS.map(([code,name])=>`<button type="button" class="lang-item${code===LANG?' on':''}" data-lang="${code}" lang="${code}">${name}</button>`).join('')}</div>`);
});
byId('dialogBody').addEventListener('click',event=>{
  const b=event.target.closest('[data-lang]');if(!b)return;
  sfx('tick');dialog.close();setLang(b.dataset.lang);
});
document.addEventListener('langchange',()=>{ // pictures with words in them are painted again
  packThumbs.clear();miniCache.clear();packLabels.clear();
  if(miniPack.gl)for(const pair of miniPack.tex.values())for(const t of pair)miniPack.gl.deleteTexture(t);
  miniPack.tex.clear();if(typeof chestResetTex==='function')chestResetTex();
  if(swap3d.layers)for(const layer of swap3d.layers)layer.key=null;
  try{paintPackTextures();wakePack();}catch{}
  for(const item of miniPack.items)item.drawnAt=0;kickMini();
  renderTray();renderLevel();
  if(screen==='market')renderMarket();
  if(screen==='trophy')renderTrophies();
  for(const meta of binderMetadata.values())refreshBinderName(meta);
  if(screen==='binder')renderBinder();
  if(screen==='result'&&viewed)renderPerson(viewed,resultSource,false,binderReturn);
});
paintAboutButton();
// the title keeps clear of the language button in long-word languages
function fitTitle(){
  const h=byId('gameTitle');h.style.fontSize='';
  const room=document.documentElement.clientWidth-32,r=document.createRange();r.selectNodeContents(h);
  let size=parseFloat(getComputedStyle(h).fontSize);
  for(let n=0;n<30&&r.getBoundingClientRect().width>room&&size>18;n++){size-=1;h.style.fontSize=size+'px';}
}
document.addEventListener('langchange',()=>requestAnimationFrame(fitTitle));
addEventListener('resize',fitTitle);
function fitDock(){
  if(sharedDock.hidden)return;
  const entries=sharedDock.querySelector('.home-entries');
  entries.classList.remove('dock-stacked');
  const range=document.createRange();
  const needsStack=[...entries.querySelectorAll('.entry:not([hidden])')].some(button=>{
    const label=button.lastElementChild;
    range.selectNodeContents(label);
    return range.getBoundingClientRect().width>label.getBoundingClientRect().width+.5;
  });
  entries.classList.toggle('dock-stacked',needsStack);
}
document.addEventListener('langchange',()=>requestAnimationFrame(fitDock));
addEventListener('resize',fitDock);
document.fonts?.ready.then(fitDock);
// Home & Buffett translations merged into /locales/*.js
updateSharedDock(screen);
setLang(detectLang(),false);paintLangButton();
fitTitle();
fitDock();


// === Local Mod & Dev API Bridge ===
function selectPackNow(key){
  if(!key||!save.packs[key]||opening||swapping)return false;
  if(save.currentPack===key)return true;
  if(pending){parkPending();}
  save.currentPack=key;
  pending=null;
  storeSave();
  pack3d.packKey=key;
  try{paintPackTextures();wakePack();}catch{}
  renderTray();
  renderPile();
  counters();
  return true;
}
let __batchTimer=0;
function skipRevealNow(){
  const singleCard=(__singlePackTimer&&__singlePackPerson&&revealTotal<=1&&!__batchTimer)?__singlePackPerson:null;
  if(__batchTimer||__singlePackTimer){
    if(__batchTimer){clearTimeout(__batchTimer);__batchTimer=0;}
    if(__singlePackTimer){clearTimeout(__singlePackTimer);__singlePackTimer=0;}
    __singlePackPerson=null;
    stage.classList.remove('opening');
    pack3d.flyStart=0;
    pending=null;
    opening=false;
    pouch.removeAttribute('aria-busy');
    try{setTear(0);}catch{}
  }
  if(opening)return false;
  if(singleCard){
    endCeremony();
    renderPerson(singleCard,'home',false);
    window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:false}}));
    return true;
  }
  if(screen==='result'&&resultSource==='home'&&revealTotal<=1&&!revealQueue.length&&viewed){
    endCeremony();
    renderPerson(viewed,'home',false);
    window.dispatchEvent(new CustomEvent('game:single-ceremony',{detail:{active:false}}));
    return true;
  }
  endCeremony();
  revealQueue=[];
  revealTotal=1;
  renderCardStack(0);
  prepareNext(true);
  return true;
}
const HOSTED_BATCH_LIMIT=100;
const batchOpenLimit=()=>drawMode()==='local'?Infinity:HOSTED_BATCH_LIMIT;
function batchOpenPlan(){
  return ownedPacks().filter(canBatchOpenPack).map(key=>[key,shownCount(key)]).filter(([,count])=>count>0);
}
function fitBatchOpenPlan(plan){
  let remaining=batchOpenLimit();
  const batch=[];
  for(const [key,count] of plan){
    if(remaining<=0)break;
    const take=Math.min(count,remaining);
    batch.push([key,take]);
    remaining-=take;
  }
  return batch;
}
function batchOpenPacks(packKey,count,options={}){
  if(!canBatchOpenPack(packKey))return null;
  const times=Math.min(Math.max(0,Math.floor(Number(count)||0)),shownCount(packKey),batchOpenLimit());
  return settleBatchPacks([[packKey,times]],options.animate!==false);
}
function batchOpenAllPacks(plan){
  if(!Array.isArray(plan)||!plan.length)return null;
  const available=new Map(batchOpenPlan());
  const limit=batchOpenLimit();
  let total=0;
  for(const entry of plan){
    if(!Array.isArray(entry)||entry.length!==2)return null;
    const [key,count]=entry;
    const stock=available.get(key);
    if(!Number.isSafeInteger(count)||count<1||!stock||count>stock||(limit===Infinity&&stock!==count))return null;
    total+=count;
    if(total>limit)return {error:'batch-limit'};
    available.delete(key);
  }
  return settleBatchPacks(plan,false);
}
function settleDrawAction(raw,action,input,{now,lang,project=false}){
  settlementTime=now;
  settlementLang=lang??'zh';
  try{
    if(project){save={market:readMarket(raw.market)};return marketState();}
    save=normalizeGameSave(raw,now,true);
    pending=savedPending();
    resetTrophyAgg();
    trophyMemo.clear();
    const firstTrophyCheck=!save.trophy?.n;
    initTrophies();
    applyLevel();
    if(firstTrophyCheck)settleTrophies(true);
    const levelBefore=save.level.lv;
    const experience=[];
    let freshDraw=false;
    const recordExp=(tier,source,animate,legacy=false)=>{
      if(source==='draw'&&!legacy)freshDraw=true;
      const units=legacy?gainExp(tier,now,false):gainCardExp(tier,source,false);
      experience.push({tier,source,units});
      return units;
    };
    const reject=(error,status=409)=>({status,error});
    const cards=[],newKeys=new Set();
    let result={};
    if(action==='open'||action==='batch'){
      const plan=action==='open'?[[input.packKey,1]]:input.plan;
      if(plan.some(([key,count])=>!validPackKey(key)||count>(save.packs[key]??0)))return reject('PACK_UNAVAILABLE');
      const batchNames=new Map();
      for(const [key,count] of plan){
        const kind=key.split(':')[0];
        if(action==='batch'){
          if(!canBatchOpenPack(key))return reject('PACK_UNAVAILABLE');
          settleBatchPackType(key,count,cards,newKeys,false,batchNames,recordExp,true);
          continue;
        }
        if(save.pending?.pack!==key){
          parkPending();
          save.pending=save.parked[key]??null;
          delete save.parked[key];
          pending=savedPending();
        }
        save.currentPack=key;
        const legacy=!!pending;
        if(!pending&&Object.hasOwn(NAME_PACKS,kind)){
          if(!input.name)return reject('NAME_REQUIRED',400);
          pending=kind==='past'?pastLife(input.name):namesake(input.name);
          save.pending={cards:[personKey(pending)],queue:save.drama.queue,wishId:pending.wishId,pack:key,name:input.name,rest:[]};
        }
        if(!pending){
          const next=drawFromPack(key);
          pending=next.person;
          save.pending={cards:[personKey(pending)],queue:next.queue,wishId:pending.wishId,pack:key,rest:drawPackRest(pending,next.queue,key)};
        }
        const {queue,rest}=save.pending;
        cards.push(...commitPack(key,pending,queue,rest,(who,carried)=>{
          if(!save.keys.includes(personKey(who)))newKeys.add(personKey(who));
          collectCard(who,carried);
          return recordExp(who.tier,'draw',false,legacy);
        }));
      }
      if(!save.packs[save.currentPack])save.currentPack=ownedPacks()[0]??'base:1';
      result={packKey:plan[0][0],openedPacks:plan.reduce((n,[,count])=>n+count,0)};
    }else if(action==='gift'){
      const code=giftSeal.decode(input.code);
      const key=code&&code.id+':'+code.age;
      if(!key||!validKey(key)||code.age>identityOf(code.id).maxAge)return reject('INVALID_GIFT',400);
      if(save.keys.includes(key))return reject('GIFT_OWNED');
      const day=giftToday();
      if(day.count>=GIFT_DAILY_LIMIT)return reject('GIFT_LIMIT');
      const person=applyWish(loadPerson(key),code.wish);
      save.keys.push(key);
      save.gifted.push(key);
      if(person.wishId)save.cardWishes[key]=person.wishId;
      day.count++;
      save.trophy.n.gifts=tn('gifts')+1;
      recordExp(person.tier,'gift');
      cards.push(person);
      newKeys.add(key);
    }else if(action==='market'){
      const market=marketState();
      if(input.slot&&market.slot!==input.slot)return reject('MARKET_EXPIRED');
      result=collectMarketPacks(market,input.claim,now);
      if(!result.claims)return reject('MARKET_UNAVAILABLE');
    }else if(action==='chest'){
      const count=input.count??save.chests;
      if(count<1||count>save.chests)return reject('CHEST_UNAVAILABLE');
      result={opened:count,packs:collectChests(count)};
    }else if(action==='favorite'){
      if(!save.keys.includes(input.key))return reject('CARD_UNAVAILABLE');
      const index=save.favorites.indexOf(input.key);
      if(input.active&&index<0)save.favorites.push(input.key);
      if(!input.active&&index>=0)save.favorites.splice(index,1);
      result={key:input.key,active:input.active};
    }else if(action==='share'){
      if(!save.keys.includes(input.key)||isGifted(input.key)||isNamesakeCard(input.key))return reject('CARD_UNAVAILABLE');
      save.trophy.n.shares=tn('shares')+1;
      const [id,age]=input.key.split(':').map(Number);
      result={key:input.key,code:giftSeal.encode(id,age,save.cardWishes[input.key]??0)};
    }else{return reject('INVALID_ACTION',400);}
    const chestsBeforeAwards=save.chests;
    const trophies=settleTrophies(false,!experience.length||freshDraw||action==='gift').awards.map(({track,step,tier,units,last})=>({id:track.id,step,tier,units,last}));
    return {save,result:{...result,cards:cards.map(card=>({key:personKey(card),tier:card.tier,wishId:card.wishId,name:save.nameOverrides[personKey(card)]})),newKeys:[...newKeys],experience,trophies,levelBefore,levelAfter:save.level.lv,chests:save.chests,chestsFromTrophies:save.chests-chestsBeforeAwards}};
  }finally{
    save=pending=settlementTime=settlementLang=undefined;
    resetTrophyAgg();
    trophyMemo.clear();
  }
}
function settleBatchPackType(packKey,times,allCards,newKeySet,animate,batchNames,cardExp,hosted=false){
  if(save.currentPack!==packKey){
    if(pending)parkPending();
    save.currentPack=packKey;
    pending=null;
  }
  for(let i=0;i<times;i++){
    let person,firstQueue,rest;
    if(i===0){
      if(!pending){
        const parked=save.parked?.[packKey];
        if(parked){
          delete save.parked[packKey];
          save.pending=parked;
          pending=savedPending();
        }
      }
      if(pending&&(save.pending?.pack??'base:1')===packKey){
        person=pending;
        firstQueue=save.pending?.queue??save.drama.queue;
        rest=save.pending?.rest;
      }
    }
    const legacy=hosted&&!!person;
    if(!person){
      const next=drawFromPack(packKey,save.drama,save.level.lv,batchNames);
      person=next.person;
      firstQueue=next.queue;
      rest=drawPackRest(person,next.queue,packKey,batchNames);
    }
    allCards.push(...commitPack(packKey,person,firstQueue,rest, (who,queue)=>{
      const key=personKey(who);
      if(!save.keys.includes(key))newKeySet.add(key);
      collectCard(who,queue);
      return cardExp(who.tier,'draw',animate,legacy);
    },batchNames));
  }
}
async function hostedBatch(plan,animate){
  if(opening||swapping||chestBusy||screen!=='home')return null;
  opening=true;
  const result=await requestDraw('batch',{plan});
  opening=false;
  if(!result)return {error:'hosted'};
  const cards=drawCards(result);
  queueDrawPresentation(result);
  if(animate&&cards.length){
    revealQueue=cards.slice(1);revealTotal=cards.length;
    renderPerson(cards[0],'home',true);
  }else{syncCurrentPack();batchChargePending=true;}
  return {...result,cards};
}
function settleBatchPacks(plan,animate){
  if(drawMode()!=='local')return hostedBatch(plan,animate);
  const openedPacks=plan.reduce((sum,[,count])=>sum+count,0);
  if(opening||swapping||chestBusy||screen!=='home'||openedPacks<1)return null;
  const previousSave=save,previousPending=pending,previousChargeLength=chargeQueue.length;
  const levelBefore=save.level.lv;
  const allCards=[],newKeySet=new Set();
  opening=true;
  let committed=false,deferredOpening=false;
  try{
    save=structuredClone(save);
    const batchNames=new Map(),auraStartedAt=gameNow();
    const cardExp=(tier,source,show)=>gainCardExp(tier,source,show,auraStartedAt);
    for(const [key,count] of plan)settleBatchPackType(key,count,allCards,newKeySet,animate,batchNames,cardExp);
    const selected=animate?plan[0][0]:previousSave.currentPack;
    save.currentPack=save.packs[selected]>0?selected:ownedPacks()[0]??'base:1';
    if(!storeSave())return {error:'storage'};
    committed=true;
  }catch(e){
    console.warn('Batch pack settlement interrupted',e);
    return null;
  }finally{
    if(!committed){
      save=previousSave;
      pending=previousPending;
      chargeQueue.length=previousChargeLength;
      applyLevel();
      opening=false;
      counters();
    }
  }
  const res={
    packKey:plan[0][0],
    openedPacks,
    cards:allCards,
    newKeys:[...newKeySet],
    levelBefore,
    levelAfter:save.level.lv,
  };
  try{
    window.dispatchEvent(new Event('game:batch-pack-opened'));
    counters();
    if(animate&&allCards.length){
      deferredOpening=true;
      pouch.setAttribute('aria-busy','true');
      revealQueue=allCards.slice(1);
      revealTotal=allCards.length;
      const rect=pouch.getBoundingClientRect();
      const best=allCards.reduce((highest,person)=>Math.max(highest,person.tier),0);
      stage.classList.add('opening');
      pack3d.flyStart=performance.now();wakePack();
      try{burstFx(rect,best);sfx('burst',best);}catch(e){console.warn('Batch burst interrupted',e);}
      __batchTimer=window.setTimeout(()=>{
        __batchTimer=0;
        stage.classList.remove('opening');
        pack3d.flyStart=0;
        opening=false;
        pouch.removeAttribute('aria-busy');
        try{setTear(0);}catch{}
        try{renderPerson(allCards[0],'home',true);}catch(e){console.warn('Batch card presentation interrupted',e);recoverPackInput();}
      },motion.matches?45:470);
    }else{
      syncCurrentPack();
      shownFromSave();
      renderLevel();
      batchChargePending=true; // The summary and its card details take priority over the upgrade dialog.
      if(save.level.lv>levelBefore)levelFrom??=levelBefore;
      checkTrophies();
      if(trophyReady)updateMarketDot();
    }

  }catch(e){
    console.warn('Batch pack presentation interrupted',e);
    if(__batchTimer){clearTimeout(__batchTimer);__batchTimer=0;}
    revealQueue=[];revealTotal=1;
    deferredOpening=false;
    recoverPackInput();
    res.showSummary=true;
  }finally{
    if(!deferredOpening)opening=false;
  }
  return res;
}
function getMarketClaimableCount(){
  const m=marketState();
  let goldCount=0,simLast=m.goldClaimLevel??0;
  let nextNeed=(Math.floor(simLast/10)+1)*10;
  while(save.level.lv>=nextNeed){
    goldCount++;
    simLast=nextNeed;
    nextNeed=(Math.floor(simLast/10)+1)*10;
  }
  const baseCount=baseLeft(m,drawNow())?0:1;
  const shelfCount=m.offers.length-m.claimed.length;
  return goldCount+baseCount+shelfCount;
}
function collectMarketPacks(m,claim,now){
  let claims=0,packsAdded=0;
  if((claim==='all'||claim==='gold')&&!goldTaken(m)){
    const first=goldNeed(m),count=claim==='gold'?1:Math.floor((save.level.lv-first)/10)+1;
    m.goldClaimLevel=first+10*(count-1);
    save.packs[MARKET_FREE]=(save.packs[MARKET_FREE]??0)+count;
    claims+=count;packsAdded+=count;
  }
  if((claim==='all'||claim==='base')&&!baseLeft(m,now)){
    m.baseAt=now;
    save.packs[BASE_GIFT]=(save.packs[BASE_GIFT]??0)+BASE_GIFT_N;
    claims++;packsAdded+=BASE_GIFT_N;
  }
  for(let i=0;i<m.offers.length;i++){
    if((claim!=='all'&&i!==claim)||m.claimed.includes(i))continue;
    const key=m.offers[i];
    if(!key)continue;
    m.claimed.push(i);
    const k=key.split(':')[0];
    if((k==='past'||k==='namesake')&&!save.freeUsed.includes(k))save.freeUsed.push(k);
    save.packs[key]=(save.packs[key]??0)+1;
    claims++;packsAdded++;
  }
  if(claims&&save.trophy?.n)save.trophy.n.market=tn('market')+claims;
  return {claims,packsAdded};
}
function claimAllMarketNow(){
  if(drawMode()!=='local')return requestDraw('market',{claim:'all',slot:marketState().slot}).then(result=>{
    if(result){sfx('claim');renderMarket();queueDrawPresentation(result);}
    return result;
  });
  const m=marketState(),{claims,packsAdded}=collectMarketPacks(m,'all',Date.now());
  if(!claims)return {claims,packsAdded};
  storeSave();
  sfx('claim');
  checkTrophies();
  renderMarket(m);
  renderTray();
  renderPile();
  counters();
  return {claims,packsAdded};
}
function collectChests(count){
  const gained={};
  for(let i=0;i<count;i++){
    const key=chestPack();
    save.chests--;
    save.packs[key]=(save.packs[key]??0)+1;
    gained[key]=(gained[key]??0)+1;
  }
  return gained;
}
function openAllChestsInstantNow(){
  if(chestBusy||opening||swapping)return null;
  if(drawMode()!=='local')return requestDraw('chest',{}).then(result=>{
    if(result){sfx('claim');renderChest();queueDrawPresentation(result);}
    return result;
  });
  const count=chestShown();
  if(count<1)return null;
  const gained=collectChests(count);
  storeSave();
  sfx('claim');
  renderChest();
  if(pack3d.packKey!==save.currentPack||!save.packs[save.currentPack])syncCurrentPack();
  else{renderTray();renderPile();}
  counters();
  return {opened:count,packs:gained};
}
window.GameAPI = {
  STORE,
  LANG_KEY,
  I18N,
  LANGS,
  getLang: () => LANG,
  loadLocale,
  addTranslations,
  getSave: () => save,
  installDrawSync:sync=>{drawSync=sync;},
  drawStateChanged,applyDrawMirror,showRecoveredDraw,drawUnavailable,
  isSaveUnreadable: () => unreadableSave,
  replaceSave: (next) => { save = next; resetTrophyAgg(); pending = savedPending(); storeSave(); counters(); syncCurrentPack(); },
  storeSave,
  reloadSave: () => { save = load(); resetTrophyAgg(); pending = savedPending(); counters(); syncCurrentPack(); return save; },
  loadPerson,
  loadCollectedPerson,
  drawPerson,
  personKey,
  PACK_KINDS,
  RARITIES,
  SPECIAL_PEOPLE,
  HISTORICAL_PROFILES,
  historicalById,
  levelWeights,
  ownedPacks,
  packKind,
  packCards,
  packThumb,
  packTiers,
  shownCount,
  selectPack: selectPackNow,
  getMarketClaimableCount,
  claimAllMarket: claimAllMarketNow,
  getChestCount: () => chestShown(),
  openAllChestsInstant: openAllChestsInstantNow,
  batchOpenPacks,
  batchOpenPlan,
  batchOpenLimit,
  fitBatchOpenPlan,
  batchOpenAllPacks,
  skipReveal: skipRevealNow,
  getRevealRemaining: () => revealQueue.length,
  syncCurrentPack,
  renderTray,
  renderPile,
  renderBinder,
  renderBinderRows,
  binderSound,
  getBinderCardMeta: key => binderMetadata.get(key),
  getBinderTagCatalog: () => ABILITIES.map(({name},i)=>({i,name:tr(name)})),
  showBinder,
  openDialog,
  closeDialog: () => { if (dialog.open) dialog.close(); },
  leaveDialogPage,
  renderPerson,
  portrait,
  nameOf,
  safe,
  serial,
  cardGrade,
  badge,
  icon,
  sfx,
  giftSeal,
  counters,
  setLang,
  tr,
  getScreen: () => screen,
  show,
  layoutDock,
  renderTrophies,
  isOpening: () => opening,
  exportCollectedCards: () => save.keys.map((key) => {
    const p = loadCollectedPerson(key);
    return {
      key,
      id: p.id,
      ageMonths: p.age,
      name: p.name,
      nation: p.nation,
      place: p.place,
      era: p.era,
      birth: p.birth,
      year: p.year,
      role: p.role,
      tier: RARITIES[p.tier]?.key ?? String(p.tier),
      tierIndex: p.tier,
      score: p.score,
      favorite: save.favorites.includes(key),
      wish: p.wish ?? '',
    };
  }),
};
window.dispatchEvent(new CustomEvent('game:ready', { detail: window.GameAPI }));

})();

