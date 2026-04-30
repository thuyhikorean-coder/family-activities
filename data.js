const activitiesData = [
  {
    "group": "Nhóm 1: Kỹ năng sống & Tự lập",
    "activities": [
      { "id": "1-1", "name": "Ngày làm \"Bếp trưởng\"", "description": "Giao cho hai con một ngân sách cố định. Các con sẽ tự lên thực đơn, đi chợ/siêu thị mua đồ và nấu một bữa tối hoàn chỉnh cho cả nhà." },
      { "id": "1-2", "name": "Lên kế hoạch cho một chuyến đi chơi cuối tuần", "description": "Bố mẹ đưa ra hạn mức tài chính, các con tự tìm địa điểm, lên lịch trình, tính toán chi phí di chuyển và ăn uống cho cả gia đình." },
      { "id": "1-3", "name": "Thử thách di chuyển bằng phương tiện công cộng", "description": "Để hai anh/chị em tự tìm hiểu bản đồ xe buýt/tàu điện trên cao và di chuyển từ nhà đến một điểm đến an toàn đã hẹn trước với bố mẹ." },
      { "id": "1-4", "name": "Tham gia sửa chữa đồ đạc trong nhà", "description": "Cùng bố mẹ thay bóng đèn, lắp ráp một món đồ nội thất đơn giản (như giá sách), hoặc sơn lại một mảng tường." },
      { "id": "1-5", "name": "Học khóa sơ cứu cơ bản (First Aid)", "description": "Cả gia đình cùng đăng ký một lớp học kỹ năng sinh tồn, cách xử lý vết thương, hô hấp nhân tạo để biết cách bảo vệ bản thân và người khác." }
    ]
  },
  {
    "group": "Nhóm 2: Trách nhiệm xã hội & Cộng đồng",
    "activities": [
      { "id": "2-1", "name": "Tình nguyện tại trạm cứu hộ động vật hoặc mái ấm", "description": "Dành một ngày cuối tuần để dọn dẹp, chăm sóc chó mèo hoặc chơi cùng các em nhỏ có hoàn cảnh khó khăn. Góc nhìn về sự chia sẻ sẽ được mở rộng rất nhiều." },
      { "id": "2-2", "name": "Tổ chức \"Garage Sale\" dọn nhà", "description": "Hai con tự lọc ra quần áo, sách truyện, đồ chơi cũ còn tốt để bán lại với giá rẻ hoặc mang đi quyên góp." },
      { "id": "2-3", "name": "Phỏng vấn \"người lớn\"", "description": "Khuyến khích con chuẩn bị bộ câu hỏi và phỏng vấn ông bà hoặc một người họ hàng lớn tuổi về cuộc sống của họ khi ở độ tuổi 12-13." },
      { "id": "2-4", "name": "Dọn rác bảo vệ môi trường", "description": "Cả nhà cùng tham gia một chiến dịch nhặt rác tại công viên, bãi biển hoặc khu vực sinh sống quanh nhà." }
    ]
  },
  {
    "group": "Nhóm 3: Tư duy tài chính & Nghề nghiệp thực tế",
    "activities": [
      { "id": "3-1", "name": "Trải nghiệm \"Đi làm cùng bố mẹ\"", "description": "Cho con đến nơi làm việc của bạn hoặc của chồng một ngày, quan sát cách người lớn giao tiếp, xử lý công việc và quản lý đội ngũ." },
      { "id": "3-2", "name": "Khởi nghiệp \"mini\"", "description": "Khuyến khích hai con tự tạo ra một dự án kinh doanh nhỏ trong mùa hè (ví dụ: làm đồ handmade, bán nước giải khát ở công viên, hoặc thiết kế áo thun)." },
      { "id": "3-3", "name": "Mở tài khoản tiết kiệm riêng", "description": "Dẫn con ra ngân hàng, hướng dẫn cách mở sổ tiết kiệm/tài khoản và tự quản lý tiền tiêu vặt hàng tháng của mình." },
      { "id": "3-4", "name": "Thử thách 1 tuần chi tiêu tối giản", "description": "Đặt ra luật chơi cho cả gia đình trong một tuần chỉ tiêu tiền cho những nhu cầu thiết yếu nhất, cắt giảm toàn bộ chi tiêu giải trí, ăn hàng để hiểu giá trị của đồng tiền." }
    ]
  },
  {
    "group": "Nhóm 4: Văn hóa, Nghệ thuật & Sáng tạo",
    "activities": [
      { "id": "4-1", "name": "Ngày cuối tuần \"Cai nghiện công nghệ\" (No-tech Weekend)", "description": "48 giờ cả nhà không sử dụng điện thoại, TV, iPad. Các thành viên phải tự tìm cách giải trí bằng việc đọc sách, chơi board game, làm vườn hoặc trò chuyện." },
      { "id": "4-2", "name": "Đến thăm các làng nghề truyền thống", "description": "Cùng nhau tới các làng nghề (như gốm Bát Tràng, lụa Vạn Phúc...) để tận tay nhào đất nặn gốm, xem cách các nghệ nhân làm việc tỉ mỉ." },
      { "id": "4-3", "name": "Câu lạc bộ sách gia đình", "description": "Cả nhà cùng chọn đọc chung một cuốn sách (có thể về phiêu lưu, tâm lý tuổi teen, khoa học) và tổ chức một buổi trà chiều để tranh luận về các nhân vật." },
      { "id": "4-4", "name": "Đi xem một môn nghệ thuật hoàn toàn mới", "description": "Thử trải nghiệm xem kịch nói, múa rối nước, hoặc nghe nhạc giao hưởng để phá vỡ vùng an toàn về sở thích giải trí." }
    ]
  },
  {
    "group": "Nhóm 5: Thiên nhiên & Thử thách thể chất",
    "activities": [
      { "id": "5-1", "name": "Cắm trại tự túc", "description": "Tổ chức một chuyến đi cắm trại nơi các con chịu trách nhiệm chính trong việc dựng lều, nhóm lửa và chuẩn bị đồ nướng." },
      { "id": "5-2", "name": "Chinh phục một cột mốc thể chất", "description": "Đăng ký cho cả nhà cùng tham gia một giải chạy bộ 5km hoặc một buổi leo núi trong nhà (Rock climbing) để rèn luyện ý chí không bỏ cuộc." },
      { "id": "5-3", "name": "Tự trồng và thu hoạch một loại cây", "description": "Giao cho hai con chăm sóc một chậu cây cảnh khó tính hoặc trồng một luống rau từ lúc gieo hạt đến khi thu hoạch được để rèn luyện sự kiên nhẫn." }
    ]
  },
  {
    "group": "Nhóm 6: Kỹ năng Sinh tồn & Xử lý tình huống khẩn cấp",
    "activities": [
      { "id": "6-1", "name": "Thực hành thoát hiểm", "description": "Lên kịch bản và diễn tập cách thoát hiểm khi có hỏa hoạn tại chung cư hoặc nhà đất." },
      { "id": "6-2", "name": "Kỹ sư cơ khí \"nhí\"", "description": "Học cách tự thay lốp xe đạp, lắp xích xe bị tuột hoặc bơm xe đúng áp suất." },
      { "id": "6-3", "name": "Đọc biển báo giao thông", "description": "Cùng ra đường và thi xem ai nhận biết và giải thích đúng nhiều biển báo giao thông nhất." },
      { "id": "6-4", "name": "Võ tự vệ cơ bản", "description": "Tham gia một khóa học ngắn hạn hoặc học qua video cách thoát khỏi các tình huống bị túm tay, khống chế." },
      { "id": "6-5", "name": "Sinh tồn không GPS", "description": "Học cách xem bản đồ giấy, xác định phương hướng bằng la bàn hoặc mặt trời (không dùng điện thoại)." },
      { "id": "6-6", "name": "Kịch bản mất ví/điện thoại", "description": "Thực hành giả định con đang ở ngoài đường và mất hết đồ đạc, con sẽ phải làm gì, nhờ ai giúp đỡ." },
      { "id": "6-7", "name": "Khâu vá cơ bản", "description": "Học cách xỏ kim, đơm lại một chiếc cúc áo bị đứt hoặc khâu vết rách nhỏ trên quần áo." },
      { "id": "6-8", "name": "Sử dụng bình cứu hỏa", "description": "Tìm hiểu và thực hành cách dập tắt đám cháy nhỏ bằng bình bọt/bình khí hoặc chăn ướt." },
      { "id": "6-9", "name": "Chuẩn bị \"Túi sinh tồn\" (Go-bag)", "description": "Cùng nhau lên danh sách và đóng gói một balo chứa đồ dùng thiết yếu phòng trường hợp khẩn cấp phải rời nhà ngay lập tức." },
      { "id": "6-10", "name": "Bơi sinh tồn", "description": "Rèn luyện cách đứng nước và các kỹ năng sống sót khi rơi xuống nước sâu." }
    ]
  },
  {
    "group": "Nhóm 7: Thế giới Nội tâm & Trí tuệ Cảm xúc",
    "activities": [
      { "id": "7-1", "name": "Nhật ký biết ơn", "description": "Mỗi ngày viết ra 3 điều khiến bản thân thấy biết ơn, duy trì liên tục trong 30 ngày." },
      { "id": "7-2", "name": "Tạo \"Bảng tầm nhìn\" (Vision Board)", "description": "Cắt dán hình ảnh từ tạp chí để phác họa bức tranh về con người mà con muốn trở thành trong 5 năm tới." },
      { "id": "7-3", "name": "Thiền hoặc Yoga buổi sáng", "description": "Dành 15 phút mỗi sáng tĩnh tâm, học cách hít thở sâu để quản lý căng thẳng." },
      { "id": "7-4", "name": "Thư gửi tương lai", "description": "Viết một bức thư cho \"Chính mình năm 18 tuổi\", niêm phong lại và cất đi." },
      { "id": "7-5", "name": "Phân tích tâm lý nhân vật", "description": "Cùng xem một bộ phim tâm lý sâu sắc và thảo luận về cách nhân vật đối diện với khủng hoảng." },
      { "id": "7-6", "name": "Thực hành xin lỗi/cảm ơn chân thành", "description": "Tập cách nói lời xin lỗi đi thẳng vào vấn đề, không đổ lỗi và cảm ơn cụ thể về hành động của người khác." },
      { "id": "7-7", "name": "Trắc nghiệm tính cách", "description": "Làm bài trắc nghiệm MBTI hoặc Holland để con tự khám phá điểm mạnh, điểm yếu và thiên hướng của mình." },
      { "id": "7-8", "name": "Ngày \"Nói có\" (Yes Day)", "description": "Một ngày bố mẹ đồng ý với mọi yêu cầu hợp lý và an toàn của con." },
      { "id": "7-9", "name": "Góc bình yên (Safe Space)", "description": "Tự thiết kế một góc nhỏ trong phòng riêng chỉ để ngồi đọc sách, nghe nhạc những lúc thấy áp lực." },
      { "id": "7-10", "name": "Gọi tên cảm xúc", "description": "Học cách phân biệt các loại cảm xúc phức tạp (thất vọng, ghen tị, tủi thân...) thay vì chỉ nói \"con buồn\" hay \"con chán\"." }
    ]
  },
  {
    "group": "Nhóm 8: Công nghệ, Kỹ thuật số & Tương lai",
    "activities": [
      { "id": "8-1", "name": "Xây dựng Website/Blog gia đình", "description": "Cùng nhau tự tạo một trang web tĩnh đơn giản (viết code cơ bản và đưa lên mạng bằng các nền tảng miễn phí như Netlify) để lưu giữ câu chuyện gia đình." },
      { "id": "8-2", "name": "Sáng tạo cùng AI", "description": "Trải nghiệm dùng các công cụ Trí tuệ nhân tạo để lên ý tưởng kịch bản game, làm một bài thơ hoặc tạo ra các bức ảnh nghệ thuật." },
      { "id": "8-3", "name": "Lập trình cơ bản", "description": "Làm quen với tư duy logic qua việc kéo thả code trên Scratch hoặc viết vài dòng lệnh Python đơn giản." },
      { "id": "8-4", "name": "An ninh mạng thực chiến", "description": "Tìm hiểu cách tạo mật khẩu mạnh, nhận diện email/tin nhắn lừa đảo và cách bảo mật tài khoản cá nhân." },
      { "id": "8-5", "name": "Đạo diễn Stop-motion", "description": "Dùng đất sét hoặc đồ chơi Lego để quay một đoạn phim stop-motion bằng điện thoại." },
      { "id": "8-6", "name": "Giải đấu E-sport gia đình", "description": "Tổ chức một giải thi đấu game lành mạnh (như Mario Kart, Overcooked) để học về tinh thần thể thao công bằng." },
      { "id": "8-7", "name": "Thiết kế Slide chuyên nghiệp", "description": "Học cách trình bày ý tưởng trực quan, đẹp mắt bằng Canva hoặc PowerPoint." },
      { "id": "8-8", "name": "\"Mổ xẻ\" đồ công nghệ", "description": "Tháo tung một chiếc quạt hỏng, radio hay bàn phím cũ để xem cấu tạo linh kiện bên trong." },
      { "id": "8-9", "name": "Dọn dẹp \"Dấu chân kỹ thuật số\"", "description": "Cùng rà soát lại các tài khoản mạng xã hội, xóa các bình luận/hình ảnh không phù hợp và thiết lập quyền riêng tư." },
      { "id": "8-10", "name": "Gõ phím 10 ngón", "description": "Rèn luyện kỹ năng gõ bàn phím chuẩn xác, không nhìn phím qua các trò chơi đánh máy." }
    ]
  },
  {
    "group": "Nhóm 9: Giao tiếp & Kỹ năng Kể chuyện (Storytelling)",
    "activities": [
      { "id": "9-1", "name": "Sản xuất Podcast/Video ngắn", "description": "Áp dụng kỹ năng kể chuyện (storytelling) để thu âm một tập podcast hoặc quay video kể về một kỷ niệm tuổi thơ đáng nhớ nhất của hai anh em." },
      { "id": "9-2", "name": "Thực hành \"Elevator Pitch\"", "description": "Học cách giới thiệu bản thân thật ấn tượng, tự tin và rõ ràng chỉ trong 30-60 giây." },
      { "id": "9-3", "name": "Tranh biện gia đình (Debate)", "description": "Đưa ra một chủ đề nóng (ví dụ: Học sinh có nên dùng ChatGPT làm bài tập?) và chia phe bảo vệ quan điểm." },
      { "id": "9-4", "name": "Đóng vai (Role-play) xử lý xung đột", "description": "Đưa ra các tình huống như bị bắt nạt mạng, bạn bè chơi xấu để con tập cách phản ứng." },
      { "id": "9-5", "name": "Viết bài Đánh giá (Review)", "description": "Khuyến khích con viết một bài nhận xét sắc sảo, có lập luận về một nhà hàng hoặc cuốn sách vừa đọc." },
      { "id": "9-6", "name": "Viết Email trang trọng", "description": "Dạy con cấu trúc viết một email chuyên nghiệp để hỏi thông tin, xin lỗi hoặc gửi lời cảm ơn." },
      { "id": "9-7", "name": "Làm MC dẫn chương trình", "description": "Giao cho con nhiệm vụ lên kịch bản và làm MC cho một bữa tiệc sinh nhật hoặc dịp kỷ niệm của gia đình." },
      { "id": "9-8", "name": "Phỏng vấn hóc búa", "description": "Đổi vai để các con đặt ra những câu hỏi sắc bén phỏng vấn bố mẹ về quan điểm sống." },
      { "id": "9-9", "name": "Nghệ thuật từ chối", "description": "Học cách nói \"Không\" khéo léo, kiên quyết mà không làm tổn thương người khác." },
      { "id": "9-10", "name": "Tham gia câu lạc bộ Kịch/Hùng biện", "description": "Khuyến khích con bứt phá sự rụt rè bằng cách đứng trên sân khấu." }
    ]
  },
  {
    "group": "Nhóm 10: Trải nghiệm Nghề nghiệp & Môi trường làm việc",
    "activities": [
      { "id": "10-1", "name": "Khám phá Coworking Space", "description": "Dẫn con đến một không gian làm việc chung chuyên nghiệp, để con quan sát cách mọi người trân trọng sự yên tĩnh, không gian ánh sáng hợp lý và cách làm việc độc lập." },
      { "id": "10-2", "name": "Viết CV \"nhí\"", "description": "Liệt kê những kỹ năng, thành tích và kinh nghiệm cá nhân hiện có vào một bản Hồ sơ năng lực." },
      { "id": "10-3", "name": "Nghiên cứu 3 nghề nghiệp mơ ước", "description": "Tìm hiểu chi tiết về mức lương, tính chất công việc và kỹ năng cần có của những ngành nghề con đang thích." },
      { "id": "10-4", "name": "Phiên chợ Kỹ năng", "description": "Các con tự \"chào bán\" sức lao động của mình (như đấm lưng, rửa bát, dạy em học) để kiếm tiền tiêu vặt từ bố mẹ." },
      { "id": "10-5", "name": "Quản trị thời gian Pomodoro", "description": "Thực hành làm bài tập hoặc làm việc nhà tập trung cao độ trong 25 phút, nghỉ 5 phút." },
      { "id": "10-6", "name": "Xem TED Talks", "description": "Cùng xem các bài diễn thuyết truyền cảm hứng và tóm tắt lại thông điệp chính." },
      { "id": "10-7", "name": "Thực tập sinh 1 ngày", "description": "Xin cho con đến phụ việc (không lương) tại một tiệm sách, quán cafe hoặc cửa hàng của người quen để hiểu nỗi vất vả khi đi làm." },
      { "id": "10-8", "name": "Làm bảng Excel chi tiêu", "description": "Dạy con dùng bảng tính để theo dõi tiền tiêu vặt, tiền mừng tuổi." },
      { "id": "10-9", "name": "Freelancer vs Office worker", "description": "Thảo luận về sự khác biệt giữa làm việc tự do, làm việc từ xa và làm việc tại văn phòng truyền thống." },
      { "id": "10-10", "name": "Dự án Gây quỹ", "description": "Tự lên kế hoạch thu gom giấy vụn/chai lọ, bán lấy tiền và tự quyết định cách sử dụng số tiền đó (mua sách, quyên góp)." }
    ]
  },
  {
    "group": "Nhóm 11: Gắn kết Gia đình & Kỷ niệm",
    "activities": [
      { "id": "11-1", "name": "Tự sáng chế Boardgame", "description": "Dùng giấy bìa và bút màu thiết kế một trò chơi cờ bàn với luật chơi mang đậm dấu ấn gia đình." },
      { "id": "11-2", "name": "Cây phả hệ", "description": "Cùng vẽ sơ đồ gia tộc và nghe những câu chuyện lịch sử về ông bà, cụ kỵ." },
      { "id": "11-3", "name": "Bữa tối Ánh nến (Blackout Dinner)", "description": "Tắt hết đèn điện, cất điện thoại, cả nhà ăn tối chỉ với ánh nến để tập trung hoàn toàn vào câu chuyện của nhau." },
      { "id": "11-4", "name": "Đổi vai 24h", "description": "Các con làm \"bố mẹ\" ra quyết định lịch trình trong ngày, bố mẹ làm \"con\" vâng lời." },
      { "id": "11-5", "name": "Talent Show gia đình", "description": "Tổ chức một buổi tối biểu diễn tài năng: hát, nhảy, làm ảo thuật hay kể chuyện cười." },
      { "id": "11-6", "name": "Đêm kể chuyện \"Ngày xưa\"", "description": "Bố mẹ chia sẻ về những thất bại, ngốc nghếch hoặc kỷ niệm mối tình đầu thời đi học." },
      { "id": "11-7", "name": "Vẽ tranh tường/Tranh khổ lớn", "description": "Cùng nhau sáng tác một tác phẩm nghệ thuật chung trên giấy A0." },
      { "id": "11-8", "name": "Hũ kỷ niệm (Memory Jar)", "description": "Mỗi tối viết một điều vui vẻ bỏ vào hũ, cuối năm cả nhà cùng mở ra đọc lại." },
      { "id": "11-9", "name": "Cùng xem lại video tuổi thơ", "description": "Lật lại những tấm ảnh, video lúc các con lọt lòng hoặc chập chững biết đi." },
      { "id": "11-10", "name": "Ngày hội \"Boardgame\"", "description": "Dành trọn một buổi tối chơi Ma sói, Cờ tỷ phú, hoặc Uno để rèn luyện tư duy và gắn kết." }
    ]
  },
  {
    "group": "Nhóm 12: Kỹ năng Bếp núc & Việc nhà nâng cao",
    "activities": [
      { "id": "12-1", "name": "Bảo quản thực phẩm chuẩn khoa học", "description": "Học cách sắp xếp tủ lạnh sao cho thịt, rau, đồ chín không bị nhiễm chéo và tươi lâu." },
      { "id": "12-2", "name": "Nướng bánh từ con số 0", "description": "Thử nghiệm nhào bột, ủ men và nướng một mẻ bánh mì hoặc bánh quy." },
      { "id": "12-3", "name": "Đọc nhãn dinh dưỡng", "description": "Vào siêu thị và học cách phân tích lượng đường, calo, chất bảo quản trên bao bì đồ ăn vặt." },
      { "id": "12-4", "name": "Lên thực đơn Eat Clean", "description": "Thử thách thiết kế thực đơn ăn uống lành mạnh, nhiều rau xanh cho cả nhà trong 3 ngày." },
      { "id": "12-5", "name": "Giặt giũ đồ đặc biệt", "description": "Học cách tự vò tay một chiếc áo trắng dính bẩn hoặc giặt giày thể thao đúng cách." },
      { "id": "12-6", "name": "Cắm hoa nghệ thuật", "description": "Thử cắm một lọ hoa đẹp mắt từ những loại hoa đơn giản, chi phí thấp để trang trí phòng khách." },
      { "id": "12-7", "name": "Vệ sinh nệm và ga gối", "description": "Thực hành các bước lột ga giường, hút bụi nệm và thay ga mới vuông vức." },
      { "id": "12-8", "name": "Sáng tạo từ \"Đồ thừa\"", "description": "Chế biến một món ăn mới hấp dẫn từ những nguyên liệu, thức ăn còn dư lại trong tủ lạnh." },
      { "id": "12-9", "name": "Phân loại rác tại nguồn", "description": "Rèn thói quen tách riêng rác hữu cơ, rác tái chế (giấy, nhựa) và rác vô cơ." },
      { "id": "12-10", "name": "Pha chế Mocktail/Đồ uống giải nhiệt", "description": "Học công thức pha 3 loại nước uống bổ dưỡng, đẹp mắt mời cả nhà." }
    ]
  },
  {
    "group": "Nhóm 13: Vận động, Thẩm mỹ & Khám phá Văn hóa",
    "activities": [
      { "id": "13-1", "name": "Định hình phong cách (Mix & Match)", "description": "Mở tủ quần áo, tự phối lại các món đồ cũ thành những bộ trang phục (outfit) mới mang cá tính riêng." },
      { "id": "13-2", "name": "Chăm sóc da (Skincare) tuổi dậy thì", "description": "Học cách làm sạch da cơ bản, bôi kem chống nắng và giữ gìn vệ sinh cá nhân." },
      { "id": "13-3", "name": "Nhiếp ảnh gia điện thoại", "description": "Ra ngoài và tập chụp những bức ảnh chân dung, phong cảnh có bố cục đẹp mắt chỉ bằng điện thoại." },
      { "id": "13-4", "name": "Đạp xe khám phá khu phố mới", "description": "Cùng đạp xe đến một con đường, một khu vực trong thành phố mà cả nhà chưa bao giờ đi qua." },
      { "id": "13-5", "name": "Học nhảy qua YouTube", "description": "Tự mở video và tập theo một điệu nhảy Hiphop, Shuffle dance hiện đại." },
      { "id": "13-6", "name": "Làm mới không gian sống", "description": "Tự sắp xếp, thay đổi lại vị trí bàn học, tủ sách trong phòng riêng để tạo cảm hứng mới." },
      { "id": "13-7", "name": "Tìm hiểu văn hóa qua ẩm thực", "description": "Chọn một quốc gia (ví dụ: Hàn Quốc) và cùng nhau tự làm thử một món ăn đặc trưng như Kimbap hoặc Tokbokki." },
      { "id": "13-8", "name": "Thử thách 10.000 bước chân", "description": "Đặt mục tiêu cả nhà cùng đi bộ đủ 10.000 bước mỗi ngày liên tục trong 1 tuần lễ." },
      { "id": "13-9", "name": "Tham gia giải chạy Fun Run", "description": "Đăng ký một giải chạy bộ cự ly ngắn (3km-5km) hoặc các sự kiện thể thao phong trào." },
      { "id": "13-10", "name": "Tự viết \"10 Nguyên tắc sống\"", "description": "Ngồi lại và tự đúc kết ra 10 quy tắc ứng xử, đạo đức và lối sống mà bản thân sẽ theo đuổi." }
    ]
  }
];
