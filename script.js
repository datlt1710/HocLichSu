// DỮ LIỆU PHẦN I: 40 CÂU TRẮC NGHIỆM (Đáp án đúng theo đề cương)
const part1Questions = [
    {
        q: "Câu 1. Ý nào sau đây phản ánh không đúng đối tượng nghiên cứu của Sử học?",
        options: [
            "A. Quá khứ của toàn thể nhân loại.",
            "B. Quá khứ của một quốc gia hoặc khu vực trên thế giới.",
            "C. Quá khứ của một cá nhân hoặc một nhóm, một cộng đồng người.",
            "D. Những hiện tượng tự nhiên xảy ra trong quá khứ."
        ],
        answer: 3
    },
    {
        q: "Câu 2. So với hiện thực lịch sử, nhận thức lịch sử có đặc điểm gì?",
        options: [
            "A. Nhận thức lịch sử luôn phản ánh đúng hiện thực lịch sử.",
            "B. Nhận thức lịch sử không thể tái hiện đầy đủ hiện thực lịch sử.",
            "C. Nhận thức lịch sử thường lạc hậu hơn hiện thực lịch sử.",
            "D. Nhận thức lịch sử độc lập, khách quan với hiện thực lịch sử."
        ],
        answer: 1
    },
    {
        q: "Câu 3. Hình thức nào sau đây không phải cách người xưa lưu giữ, truyền lại cho thế hệ sau những truyền thống, tri thức, khát vọng khi chưa có ghi chép, thư tịch, nghiên cứu?",
        options: [
            "A. Khắc họa trên vách đá, đồ vật.",
            "B. Ghi chép lại những gì diễn ra.",
            "C. Khắc, vẽ tranh họa trên đồ vật.",
            "D. Thực hành các nghi lễ, phong tục."
        ],
        answer: 1
    },
    {
        q: "Câu 4. Nội dung nào sau đây không phải là tác dụng trong việc khám phá và nghiên cứu lịch sử?",
        options: [
            "A. Hiểu biết được những thành tựu và văn minh nhân loại.",
            "B. Hiểu biết được những kinh nghiệm quý báu từ lịch sử.",
            "C. Rút ra những bài học kinh nghiệm có giá trị từ lịch sử.",
            "D. Tạo ra nhiều kho tàng của cải vật chất cho nhân loại."
        ],
        answer: 3
    },
    {
        q: "Câu 5. Nội dung nào sau đây không phải là vai trò của du lịch trong việc bảo tồn di tích lịch sử và văn hóa?",
        options: [
            "A. Đề xuất các giải pháp bảo tồn và phát triển.",
            "B. Quảng bá về lịch sử, văn hóa của cộng đồng.",
            "C. Kết nối, nâng cao vị thế của du lịch, lịch sử.",
            "D. Góp phần ổn định an ninh chính trị quốc gia."
        ],
        answer: 3
    },
    {
        q: "Câu 6. Nội dung nào sau đây không phải là vai trò của Sử học với việc bảo tồn phát huy giá trị di sản văn hóa, thiên nhiên?",
        options: [
            "A. Nghiên cứu sự hình thành, phát triển của di sản.",
            "B. Xác định đúng vị trí, vai trò, ý nghĩa của di sản.",
            "C. Cung cấp thông tin nhằm bảo tồn, phát huy di sản.",
            "D. Hoạch định chiến lược bảo tồn, phát huy di sản."
        ],
        answer: 3
    },
    {
        q: "Câu 7. Hãy nối cột A và B để thực hiện đúng thành tựu mà các nền văn minh cổ đại phương Đông đã đạt được:",
        table: `
            <table class="q-table">
                <tr><th>Cột A</th><th>Cột B</th></tr>
                <tr><td>1. Trung Hoa</td><td>a. Chữ Bra-mi</td></tr>
                <tr><td>2. Ai Cập</td><td>b. Trống Đồng</td></tr>
                <tr><td>3. Văn Lang - Âu Lạc</td><td>c. Chữ tượng hình</td></tr>
                <tr><td>4. Ấn Độ</td><td>d. La bàn</td></tr>
            </table>
        `,
        options: [
            "A. 1a, 2c, 3b, 4d.",
            "B. 1d, 2c, 3b, 4a.",
            "C. 1c, 2d, 3b, 4a.",
            "D. 1d, 2a, 3b, 4c."
        ],
        answer: 1
    },
    {
        q: "Câu 8. Vì sao nói \"Xây dựng kim tự tháp ở Ai Cập là biểu hiện đỉnh cao của tính chuyên chế\"?",
        options: [
            "A. Huy động sức mạnh vật chất, tinh thần của cả quốc gia.",
            "B. Pha-ra-ông phải hiến tế để mượn sức mạnh của thần Ra.",
            "C. Tập hợp tất cả các nhà toán học hàng đầu ở phương Đông.",
            "D. Áp dụng những kỹ thuật tiến bộ nhất của các nước châu Á."
        ],
        answer: 0
    },
    {
        q: "Câu 9. Một trong những ý nghĩa của Nho giáo đối với nền văn minh Trung Hoa là",
        options: [
            "A. công cụ bảo vệ chế độ phong kiến.",
            "B. một trong những phát minh văn hóa.",
            "C. sách quân sự đầu tiên của người Hán.",
            "D. những kế sách trị nước bằng pháp luật."
        ],
        answer: 0
    },
    {
        q: "Câu 10. Nhận định nào sau đây về nền văn minh cổ - trung đại phương Đông là đúng?",
        options: [
            "A. Đạt được nhiều thành tựu rực rỡ nhưng không có đóng góp cho văn minh nhân loại.",
            "B. Phát triển sớm, đạt rất nhiều thành tựu nhưng cũng biểu hiện tính bảo thủ và trì trệ.",
            "C. Văn minh phương Đông đã đặt nền móng cơ bản cho sự phát triển của phương Tây.",
            "D. Nguyên nhân sụp đổ chủ yếu của văn minh phương Đông là do các vị vua yếu kém."
        ],
        answer: 1
    },
    {
        q: "Câu 11. Một trong những nội dung là ý nghĩa to lớn của những cống hiến về khoa học, kĩ thuật của người Hy Lạp - La Mã là",
        options: [
            "A. đặt nền tảng cho sự phát triển của các ngành khoa học, kĩ thuật.",
            "B. đặt nền móng vững chắc cho chủ nghĩa thực dân ra đời, phát triển.",
            "C. tri thức của khoa học phương Đông thật sự trở thành khoa học.",
            "D. khẳng định sự sai lầm rõ ràng của trường phái triết học duy tâm."
        ],
        answer: 0
    },
    {
        q: "Câu 12. Nội dung không phản ánh đúng nguyên nhân xuất hiện của phong trào Văn hóa Phục hưng ở Tây Âu là",
        options: [
            "A. ý thức hệ phong kiến và giáo lí của Giáo hội Cơ Đốc mang nặng quan điểm lỗi thời.",
            "B. tầng lớp tư sản mới ra đời có thế lực về kinh tế, song lại chưa có địa vị xã hội tương ứng.",
            "C. con người bước đầu có những nhận thức khoa học về bản chất của thế giới xung quanh.",
            "D. xuất hiện trào lưu Triết học Ánh sáng thế kỉ XVIII đã tạo tiền đề cho phong trào đấu tranh."
        ],
        answer: 3
    },
    {
        q: "Câu 13. Năm 1769, Giêm-Oát đã chế tạo thành công",
        options: [
            "A. Động cơ điện.",
            "B. Điện xoay chiều.",
            "C. Máy hơi nước.",
            "D. Con lắc đơn."
        ],
        answer: 2
    },
    {
        q: "Câu 14. Một trong những bước tiến lớn của ngành giao thông vận tải đầu thế kỷ XIX là sự ra đời của",
        options: [
            "A. đường ray xe lửa nối liền nước Anh.",
            "B. xe lửa chạy bằng đầu máy hơi nước.",
            "C. động cơ đốt trong đã được sản xuất.",
            "D. tàu vận tải đường biển trọng tải lớn."
        ],
        answer: 1
    },
    {
        q: "Câu 15. Nội dung nào sau đây là đặc điểm của cuộc cách mạng công nghiệp lần thứ hai?",
        options: [
            "A. Khoa học trở thành lao động chính.",
            "B. Cơ giới hóa sản xuất nông nghiệp.",
            "C. Sự tiến bộ về khoa học, kỹ thuật.",
            "D. Dây chuyền sản xuất hàng loạt."
        ],
        answer: 3
    },
    {
        q: "Câu 16. Một trong những nội dung là đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất là",
        options: [
            "A. quá trình xâm lược thuộc địa.",
            "B. cơ giới hóa sản xuất nông nghiệp.",
            "C. sự tiến bộ về khoa học, kỹ thuật.",
            "D. máy hơi nước và cơ giới hóa sản xuất."
        ],
        answer: 3
    },
    {
        q: "Câu 17. Nội dung nào sau đây không phản ánh đúng hệ quả tích cực của cuộc cách mạng công nghiệp thời kì cận đại?",
        options: [
            "A. Thúc đẩy sự phát triển của lực lượng sản xuất.",
            "B. Nhiều trung tâm công nghiệp mới hình thành.",
            "C. Thúc đẩy chuyển biến mạnh mẽ trong nông nghiệp.",
            "D. Giải quyết triệt để mâu thuẫn trong xã hội tư bản."
        ],
        answer: 3
    },
    {
        q: "Câu 18. Nội dung nào sau đây phản ánh không đúng về kết quả của các cuộc cách mạng công nghiệp ở các nước tư bản thời kì cận đại?",
        options: [
            "A. Hình thành hai giai cấp cơ bản trong xã hội tư bản là tư sản và vô sản.",
            "B. Góp phần thúc đẩy sự phát triển của nông nghiệp và giao thông vận tải.",
            "C. Nâng cao năng suất lao động và làm thay đổi bộ mặt các nước tư bản.",
            "D. Làm tiền đề dẫn đến sự bùng nổ các cuộc cách mạng tư sản ở châu Âu."
        ],
        answer: 3
    },
    {
        q: "Câu 19. Cho nội dung sau nói về tác động của các cuộc cách mạng công nghiệp thời cận đại:\n1. Hình thành hàng loạt các trung tâm công nghiệp ở châu Âu.\n2. Môi trường sống ngày càng bị hủy diệt, nhiều bệnh tật xuất hiện.\n3. Tạo ra nhiều nguyên liệu mới để phát triển kinh tế thế giới.\n4. Tạo điều kiện cho quá trình xâm lược thuộc địa được đẩy mạnh.\n5. Tìm ra được nhiều vùng đất mới, châu lục mới, dân cư mới.\n6. Ở châu Âu phụ nữ, trẻ em phải làm việc 14 đến 16 tiếng một ngày.\n7. Xuất hiện vũ khí hủy diệt hàng loạt: bom hạt nhân, tên lửa hành trình.\nHãy chọn ra đâu là những tác động tiêu cực của các cuộc cách mạng công nghiệp thời cận đại:",
        options: [
            "A. 2, 4, 6.",
            "B. 3, 5, 7.",
            "C. 1, 4, 7.",
            "D. 4, 6, 3."
        ],
        answer: 0
    },
    {
        q: "Câu 20. Cuộc cách mạng công nghiệp lần thứ ba khởi đầu vào khoảng",
        options: [
            "A. những năm 40 của thế kỷ XX.",
            "B. những năm 50 của thế kỷ XX.",
            "C. những năm 60 của thế kỷ XX.",
            "D. những năm 70 của thế kỷ XX."
        ],
        answer: 0
    },
    {
        q: "Câu 21. Một trong các tên gọi khác để chỉ cuộc cách mạng công nghiệp lần thứ tư là",
        options: [
            "A. cách mạng công nghiệp 4.0.",
            "B. cách mạng khoa học kĩ thuật.",
            "C. cách mạng không gian ảo.",
            "D. công cuộc tự động hóa."
        ],
        answer: 0
    },
    {
        q: "Câu 22. Cuộc cách mạng công nghiệp lần thứ ba và lần thứ tư đã đưa con người sang nền văn minh",
        options: [
            "A. nông nghiệp.",
            "B. thông tin.",
            "C. internet.",
            "D. kỹ thuật số."
        ],
        answer: 1
    },
    {
        q: "Câu 23. Nhận định nào sau đây là đúng về xu thế toàn cầu hóa và khu vực hóa?",
        options: [
            "A. Gây ra những khó khăn không thể khắc phục cho các quốc gia châu Á.",
            "B. Là xu thế không thể đảo ngược, không quốc gia nào có thể đứng ngoài.",
            "C. Đây là một hình thức xuất khẩu tư bản của các cường quốc phương Tây.",
            "D. Là một trong những hình thức thống trị của chủ nghĩa thực dân kiểu mới."
        ],
        answer: 1
    },
    {
        q: "Câu 24. Cho nội dung sau nói về ý nghĩa của các cuộc cách mạng công nghiệp thời hiện đại:\n1. Hố sâu phân cách giàu nghèo ngày càng lớn.\n2. Nạn phân biệt chủng tộc ngày càng gay gắt.\n3. Nguy cơ đánh mất bản sắc văn hóa dân tộc.\n4. Quá trình nhất thể hóa châu Âu ngày càng nhanh.\n5. Phụ nữ và trẻ em ngày càng bị bóc lột nhiều hơn.\n6. Nạn cướp bóc và bóc lột thuộc địa phổ biến hơn.\n7. Sự xung đột giữa các giá trị truyền thống và hiện đại.\nHãy chỉ ra đâu là những nguy cơ của cuộc cách mạng này đối với con người:",
        options: [
            "A. 4, 5, 6.",
            "B. 1, 3, 7.",
            "C. 1, 2, 4.",
            "D. 4, 2, 6."
        ],
        answer: 1
    },
    {
        q: "Câu 25. Cho các nội dung sau:\n1. Tiếp nhận các nguồn vốn đầu tư dưới nhiều dạng.\n2. Nâng cao chất lượng các mặt hàng dùng xuất khẩu.\n3. Mở ra cơ hội xâm nhập vào thị trường khó tính.\n4. Tiếp cận đến các công nghệ chế tạo vũ khí hạt nhân.\n5. Thu hẹp hố sâu phân cách giàu nghèo ở từng địa phương.\n6. Nâng cao chất lượng đời sống của nhân dân.\nHãy chỉ ra các cơ hội của Việt Nam dưới tác động của các cuộc cách mạng công nghiệp thời hiện đại:",
        options: [
            "A. 2, 1, 6.",
            "B. 1, 3, 5.",
            "C. 2, 4, 6.",
            "D. 1, 3, 6."
        ],
        answer: 3
    },
    {
        q: "Câu 26. Chiếc ô tô đầu tiên trên thế giới do quốc gia nào chế tạo?",
        options: [
            "A. Mỹ",
            "B. Đức",
            "C. Nhật",
            "D. Anh"
        ],
        answer: 1
    },
    {
        q: "Câu 27. Một trong những tác động tích cực của cuộc cách mạng công nghiệp lần thứ hai là",
        options: [
            "A. máy móc thay thế sức lao động của con người.",
            "B. lần đầu con người thoát khỏi phụ thuộc tự nhiên.",
            "C. hoàn thành quá trình công nghiệp hóa châu Âu.",
            "D. thúc đẩy cuộc cách mạng tư sản Anh bùng nổ."
        ],
        answer: 0
    },
    {
        q: "Câu 28. Rô-bốt đầu tiên trên thế giới được cấp quyền công dân là",
        options: [
            "A. Asimo.",
            "B. Bear.",
            "C. ChihiraAico.",
            "D. Sophia."
        ],
        answer: 3
    },
    {
        q: "Câu 29. Một trong những tác động tiêu cực của việc ra đời các công cụ sản xuất mới đối với đời sống con người trong giai đoạn hiện nay là",
        options: [
            "A. nguy cơ thất nghiệp.",
            "B. mất an toàn lao động.",
            "C. lộ thông tin cá nhân.",
            "D. phân biệt chủng tộc."
        ],
        answer: 0
    },
    {
        q: "Câu 30. Một trong những nét tương đồng của toàn cầu hóa và khu vực hóa là",
        options: [
            "A. sự liên kết, phụ thuộc nhau giữa các nước.",
            "B. quá trình xuất khẩu tư bản của các nước G7.",
            "C. sự ra đời của các tổ chức kinh tế thế giới.",
            "D. sự xuất hiện của các công ty siêu quốc gia."
        ],
        answer: 0
    },
    {
        q: "Câu 31. Nhân vật lịch sử nào được đề cập đến trong câu đố sau?\n\"Vua nào công đức lưu danh,\nDựng nước Âu Lạc, xây thành Cổ Loa?\"",
        options: [
            "A. An Dương Vương.",
            "B. Hùng vương.",
            "C. Lý Nam Đế.",
            "D. Triệu Việt Vương."
        ],
        answer: 0
    },
    {
        q: "Câu 32. Các di tích lịch sử - văn hóa của Việt Nam là một thế mạnh để phát triển",
        options: [
            "A. nông nghiệp bền vững.",
            "B. chế biến nông sản.",
            "C. du lịch.",
            "D. lâm nghiệp."
        ],
        answer: 2
    },
    {
        q: "Câu 33. Tác phẩm nào dưới đây được coi là bộ “bách khoa toàn thư” phản ánh mọi mặt đời sống xã hội Ấn Độ?",
        options: [
            "A. Sử thi Ra-ma-ya-na.",
            "B. Sử thi Ma-ha-bha-ra-ta.",
            "C. Vở kịch Sơ-kun-tơ-la.",
            "D. Sử thi Đăm-săn."
        ],
        answer: 1
    },
    {
        q: "Câu 34. Nội dung nào sau đây phản ánh đúng điểm khác biệt của văn minh so với văn hóa?",
        options: [
            "A. Văn minh ra đời trước văn hóa và hoàn toàn độc lập với văn hóa.",
            "B. Văn minh chỉ xuất hiện khi con người biết chế tạo công cụ lao động.",
            "C. Văn minh xuất hiện đồng thời với sự xuất hiện con người trên trái đất.",
            "D. Văn minh chỉ được sáng tạo trong thời kì phát triển cao của xã hội."
        ],
        answer: 3
    },
    {
        q: "Câu 35. Trong Đại hội thể thao Olimpic ở Hy Lạp cổ đại, những người chiến thắng sẽ nhận được phần thưởng là “vòng nguyệt quế” được tết từ cành và lá của loại cây nào?",
        options: [
            "A. Cây nguyệt quế.",
            "B. Cây nho.",
            "C. Cây ô-liu.",
            "D. Cây thường xuân."
        ],
        answer: 2
    },
    {
        q: "Câu 36. Nhận xét nào sau đây là đúng về cuộc cách mạng công nghiệp lần thứ nhất từ nửa sau thế kỉ XVIII?",
        options: [
            "A. Đánh dấu bước chuyển của nhân loại từ văn minh nông nghiệp sang văn minh công nghiệp.",
            "B. Những phát minh về khoa học đã tạo tiền đề trực tiếp dẫn đến những phát minh về kĩ thuật.",
            "C. Sự xuất hiện của sản xuất hàng loạt theo dây chuyền và tiêu chuẩn hóa các loại hàng hóa.",
            "D. Tự động hóa cao độ trong sản xuất hàng hóa bằng cách sử dụng rộng rãi máy tính điện tử."
        ],
        answer: 0
    },
    {
        q: "Câu 37. Cuộc cách mạng công nghiệp lần thứ tư có đặc điểm cơ bản là",
        options: [
            "A. ứng dụng năng lượng hơi nước vào sản xuất để tăng năng suất lao động.",
            "B. ứng dụng điện năng vào sản xuất hàng loạt, dây chuyền trên quy mô lớn.",
            "C. ứng dụng điện tử và công nghệ thông tin vào cơ giới hóa sản xuất.",
            "D. vạn vật kết nối dựa trên nền tảng công nghệ sinh học, kĩ thuật số."
        ],
        answer: 3
    },
    {
        q: "Câu 38. Nội dung nào sau đây là một trong những nhân tố chứng minh Sử học là môn khoa học liên ngành?",
        options: [
            "A. Sử học nghiên cứu về toàn bộ đời sống của loài người trong quá khứ trên tất cả các lĩnh vực.",
            "B. Sử học do con người sáng tạo ra trên cơ sở nghiên cứu các sự kiện, hiện tượng trong quá khứ.",
            "C. Sử học là ngành khoa học xã hội, gắn liền với đời sống hiện tại của con người.",
            "D. Sử học là ngành khoa học tự nhiên, gắn liền với sự phát triển của xã hội loài người."
        ],
        answer: 0
    },
    {
        q: "Câu 39. Nội dung nào sau đây là một trong những vai trò của Sử học đối với các ngành khoa học xã hội và nhân văn?",
        options: [
            "A. Luôn biệt lập và tách rời với các ngành khoa học xã hội và nhân văn.",
            "B. Cung cấp toàn diện kiến thức chuyên ngành của các ngành khoa học.",
            "C. Là nguồn cảm hứng đưa tới sự ra đời của các công trình khoa học.",
            "D. Là cơ sở dẫn tới sự ra đời của mọi ngành khoa học xã hội và nhân văn."
        ],
        answer: 2
    },
    {
        q: "Câu 40. Cần phải học tập và khám phá lịch sử vì học lịch sử giúp chúng ta",
        options: [
            "A. dự đoán được quy luật phát triển của vạn vật trên Trái Đất.",
            "B. hiểu được cội nguồn của bản thân, gia đình, quê hương.",
            "C. thay đổi được những sự kiện, hiện tượng xảy ra trong quá khứ.",
            "D. sáng tạo và làm phong phú thêm hiện thực lịch sử."
        ],
        answer: 1
    }
];

// DỮ LIỆU PHẦN II: 8 CÂU TRẮC NGHIỆM ĐÚNG - SAI (Mỗi câu 4 ý)
const part2Questions = [
    {
        title: "Câu 1. Đọc đoạn tư liệu sau đây:",
        quote: "Tư liệu 1: “Ngày 3-11-2020, Tổ chức Giải thưởng Du lịch Thế giới (WTA) công bố Giải thưởng Du lịch Thế giới lần thứ 27 khu vực châu Á. Theo đó, Việt Nam giành chiến thắng trong cuộc bình chọn ba hạng mục và trở thành “Điểm đến hàng đầu châu Á về di sản, ẩm thực và văn hóa”.\"\nTư liệu 2: \"Di sản văn hóa là một bộ phận của lịch sử, được lưu giữ trong quá khứ, được bảo tồn và phát huy cho đến ngày nay. Giá trị của một di sản được thể hiện trên nhiều khía cạnh như lịch sử, văn hóa, kiến trúc, kinh tế, du lịch,... Sử học và di sản văn hóa, di sản thiên nhiên có mối quan hệ gắn bó mật thiết.\"\n(SGK Lịch sử 10, Bộ Cánh Diều, trang 12)",
        items: [
            { text: "a. Việt Nam từng được vinh danh là điểm đến hàng đầu châu Á về di sản, ẩm thực, văn hóa.", isTrue: true },
            { text: "b. Các di sản văn hóa, di sản thiên nhiên là một bộ phận của lịch sử, có gắn bó với sử học.", isTrue: true },
            { text: "c. Các giá trị của di sản được thể hiện rõ nhất qua giá trị về mặt kinh tế và du lịch của di sản.", isTrue: false },
            { text: "d. Để bảo tồn, phát huy giá trị di sản, cần làm nổi bật giá trị của di sản qua nhiều khía cạnh.", isTrue: true }
        ]
    },
    {
        title: "Câu 2. Đọc đoạn tư liệu sau đây:",
        quote: "“Những kết quả nghiên cứu của Sử học về giá trị của di sản là cơ sở khoa học vững chắc cho công tác bảo tồn và phát huy giá trị của di sản đảm bảo các yêu cầu cốt lõi như đảm bảo tính nguyên trạng, giữ được “yếu tố gốc cấu thành di tích”, đảm bảo \"tính xác thực\", \"tính toàn vẹn\", \"giá trị nổi bật”... Như thế, di sản sẽ được bảo tồn và phát huy giá trị một cách bền vững, vì lợi ích chung của toàn xã hội.\"\n(SGK Lịch sử 10, Kết nối tri thức, trang 17)",
        items: [
            { text: "a. Nghiên cứu Sử học đem đến cơ sở khoa học cho việc bảo tồn, phát huy giá trị di sản.", isTrue: true },
            { text: "b. Để bảo tồn giá trị di sản, cần đảm bảo tính nguyên trạng, không được khôi phục lại.", isTrue: false },
            { text: "c. Để tăng thêm giá trị của di sản, di tích, công tác bảo tồn cần phục hồi nguyên trạng.", isTrue: false },
            { text: "d. Việc bảo tồn, phát huy các giá trị của di sản mang đến lợi ích to lớn cho toàn xã hội.", isTrue: true }
        ]
    },
    {
        title: "Câu 3. Đọc đoạn tư liệu sau đây:",
        quote: "“Nền văn học đồ sộ của Hy Lạp và La Mã cổ đại đã đặt nền móng cho văn học phương Tây. Các tác phẩm văn học không chỉ là sáng tác nghệ thuật quý giá, mà còn là nguồn tư liệu quan trọng để tìm hiểu về lịch sử của hai nền văn minh này.\nNguồn cảm hứng và đề tài phong phú của văn học Hy Lạp - La Mã cổ đại bắt nguồn từ thần thoại. Đặt nền móng cho văn học Hy Lạp - La Mã cổ đại là hai bộ sử thi I-li-át và Ô-đi-xê của Hô-me. Bên cạnh đó, thơ, văn xuôi và kịch cũng đạt được nhiều thành tựu rực rỡ.\nMột số tác giả và tác phẩm kịch nổi tiếng của Hy Lạp như: A-chi-lút với vở Ô-rết-tê, Prô-mê-tê bị xiềng, Xô-phô-clơ với vở Ơ-đíp làm vua; Ơ-ri-pít với vở Những phụ nữ thành Tơ-roa,... Tác giả và tác phẩm văn học nổi tiếng của La Mã là Ô-vi-đi-ốt với các tập thơ: Nữ anh hùng, Tình yêu...\"\n(SGK Lịch sử 10, Bộ Kết nối tri thức, trang 32)",
        items: [
            { text: "a. Nền văn học Hy Lạp - La Mã cổ đại phát triển rực rỡ với nhiều thành tựu to lớn.", isTrue: true },
            { text: "b. I-li-át và Ô-đi-xê là hai bộ sử thi ra đời sớm và đặt nền móng cho văn học thế giới.", isTrue: false },
            { text: "c. Văn học Hy Lạp - La Mã vừa mang tính nghệ thuật vừa có giá trị lớn về sử học.", isTrue: true },
            { text: "d. Văn học là thành tựu to lớn và rực rỡ nhất của văn minh Hy Lạp - La Mã cổ đại.", isTrue: false }
        ]
    },
    {
        title: "Câu 4. Đọc đoạn tư liệu sau đây:",
        quote: "“Tính chất tư sản tiến bộ của Văn hóa Phục hưng trước hết thể hiện ở nội dung chống Giáo hội và phong kiến của nó. Bởi vì trong thời Trung cổ, Giáo hội chi phối con người, cản trở bước tiến của xã hội. Giai cấp tư sản có những nhu cầu mới về văn hóa đòi hỏi phải thủ tiêu sự kiểm soát của Giáo hội đối với tư tưởng. Vì vậy họ đả kích Giáo hội và đưa văn hóa thoát khỏi sự ràng buộc của thần học, tôn giáo.\"\n(Vũ Dương Ninh: Lịch sử thế giới cận đại, Nxb Giáo dục, 2009, trang 114)",
        items: [
            { text: "a. Văn hóa Phục hưng mang tính chất tiến bộ của giai cấp tư sản ở Tây Âu.", isTrue: true },
            { text: "b. Văn hóa Phục hưng đã góp phần mở đường cho cách mạng tư sản bùng nổ.", isTrue: true },
            { text: "c. Văn hóa Phục hưng phủ nhận sự tồn tại của tôn giáo và giáo hội thiên chúa.", isTrue: false },
            { text: "d. Với thắng lợi của phong trào văn hóa Phục hưng, chủ nghĩa tư bản xác lập.", isTrue: false }
        ]
    },
    {
        title: "Câu 5. Đọc đoạn tư liệu sau đây:",
        quote: "“Ngày 17-8-1807, lần đầu tiên 40 hành khách đã tham gia một hành trình bằng đường biển từ Niu Y-oóc tới An-ba-ni trên tàu Clơ-mông và trở về an toàn. Tàu chạy được 150 hải lý (khoảng 241 km) trong 32 giờ. Cuộc chạy thử này là một sự kiện quan trọng trong lịch sử ngành hàng hải và cũng chứng minh sự thành công của các tàu thủy vận chuyển bằng máy hơi nước.\"\n(SGK Lịch sử 10, Bộ Cánh Diều, trang 33)",
        items: [
            { text: "a. Cách mạng công nghiệp thời cận đại đã đem đến cách mạng trong giao thông vận tải.", isTrue: true },
            { text: "b. Máy bay, tàu thủy hơi nước là thành tựu của cuộc cách mạng công nghiệp lần thứ nhất.", isTrue: false },
            { text: "c. Tàu thủy chạy bằng máy hơi nước đã mở đầu cho các cuộc phát kiến địa lý thời cận đại.", isTrue: false },
            { text: "d. Với thành tựu kỹ thuật trong giao thông vận tải, thương mại thế giới đã phát triển nhanh.", isTrue: true }
        ]
    },
    {
        title: "Câu 6. Đọc đoạn tư liệu sau đây:",
        quote: "“Những biến đổi xã hội cơ bản nhất là sự ra đời của giai cấp vô sản công nghiệp. Trong thời kì công trường thủ công, công nhân công trường thủ công, thợ thủ công gia đình và những người nửa vô sản khác chưa hình thành một giai cấp. Họ chưa thoát li khỏi thủ công nghiệp cũng như nông nghiệp. Họ phân tán trong nhiều phường hội và nhiều địa phương nhỏ hẹp. Quyền lợi của các phường hội và các địa phương lại tách rời nhau. Chỉ từ khi xây dựng nền công nghiệp đại cơ khí, trong các nước tư bản chủ nghĩa mà trước hết là nước Anh, giai cấp vô sản công nghiệp mới hình thành.\"\n(Vũ Dương Ninh: Lịch sử thế giới cận đại, Nxb Giáo dục, 2009, trang 39)",
        items: [
            { text: "a. Một hệ quả quan trọng của cách mạng công nghiệp là sự ra đời của giai cấp vô sản.", isTrue: true },
            { text: "b. Giai cấp vô sản là lực lượng chính thừa hưởng thành quả của cách mạng công nghiệp.", isTrue: false },
            { text: "c. Giai cấp vô sản ban đầu có nguồn gốc chủ yếu từ nông nô, thợ thủ công, thương nhân.", isTrue: false },
            { text: "d. Một tác động tiêu cực của cách mạng công nghiệp là sự bóc lột của tư sản với vô sản.", isTrue: true }
        ]
    },
    {
        title: "Câu 7. Đọc đoạn tư liệu sau đây:",
        quote: "“Các phát kiến trong lĩnh vực sinh học, cụ thể là công nghệ gen - là những đột phá ngoạn mục. Những năm gần đây, chi phí và khó khăn đã giảm đáng kể đối với việc giải mã trình tự gen và gần đây nhất là đối với kích hoạt hoặc chỉnh sửa gen. Trước đây, phải mất hơn 10 năm và 2,7 tỉ USD để hoàn thành Dự án Bản đồ Gen người. Ngày nay, một gen có thể được giải mã trình tự trong vài tiếng với chi phí dưới một nghìn đô la Mỹ.\"\n(SGK Lịch sử 10, Bộ Cánh Diều, trang 43)",
        items: [
            { text: "a. Tư liệu đề cập đến thành tựu nổi bật của cuộc cách mạng công nghiệp hiện đại.", isTrue: true },
            { text: "b. Hiện nay, con người đã giải mã và xây dựng thành công Bản đồ Gen người.", isTrue: true },
            { text: "c. Việc giải mã bản đồ Gen người đã tạo ra khả năng to lớn trong khám chữa bệnh.", isTrue: true },
            { text: "d. Công nghệ Gen đã tạo ra khả năng giải quyết mọi bệnh tật cho loài người.", isTrue: false }
        ]
    },
    {
        title: "Câu 8. Đọc đoạn tư liệu sau đây:",
        quote: "“Cách mạng khoa học - kĩ thuật hiện đại do con người làm chủ, nên được sử dụng theo những mục đích khác nhau. Công nghệ, hiểu theo nghĩa rộng, là hệ thống những yếu tố năng động phát triển sáng tạo. Nếu sử dụng đúng hướng, nó sẽ mang lại nguồn lực và sức mạnh to lớn cho con người. Ngược lại, nếu bị sử dụng với mục đích trái với lợi ích phát triển của nhân loại, thì có thể dẫn tới những sự tàn phá không lường hết được.\"\n(Nguyễn Anh Thái: Lịch sử thế giới hiện đại, Nxb Giáo dục, 2009, trang 534)",
        items: [
            { text: "a. Cách mạng công nghiệp thời kỳ hiện đại luôn mang lại những tác động hai chiều.", isTrue: true },
            { text: "b. Tác động tích cực là đảm bảo sự phát triển và lãnh đạo thế giới của một số quốc gia.", isTrue: false },
            { text: "c. Tác động tiêu cực là dẫn tới việc chế tạo những vũ khí hủy diệt, ô nhiễm, dịch bệnh.", isTrue: true },
            { text: "d. Cách mạng công nghiệp thời hiện đại có thể giải quyết những mâu thuẫn của xã hội.", isTrue: false }
        ]
    }
];

// Biến theo dõi điểm số
const totalItems = part1Questions.length + (part2Questions.length * 4); // 40 + 32 = 72 ý
let answeredCount = 0;
let correctCount = 0;
let wrongCount = 0;

function updateStats() {
    document.getElementById('stat-total').textContent = totalItems;
    document.getElementById('stat-done').textContent = answeredCount;
    document.getElementById('stat-correct').textContent = correctCount;
    document.getElementById('stat-wrong').textContent = wrongCount;

    const percent = Math.round((answeredCount / totalItems) * 100);
    document.getElementById('progress-bar').style.width = percent + '%';

    // Cập nhật bảng thống kê dưới cùng
    document.getElementById('sum-percent').textContent = percent + '%';
    document.getElementById('sum-correct').textContent = correctCount;
    document.getElementById('sum-wrong').textContent = wrongCount;
    
    const accuracy = answeredCount === 0 ? 0 : Math.round((correctCount / answeredCount) * 100);
    document.getElementById('sum-accuracy').textContent = accuracy + '%';
}

// Render Phần I
function renderPart1() {
    const container = document.getElementById('part1-container');
    container.innerHTML = '';

    part1Questions.forEach((item, qIndex) => {
        const card = document.createElement('div');
        card.className = 'card';

        let html = `<div class="q-title">${item.q}</div>`;
        if (item.table) html += item.table;
        html += `<div class="options-list" id="p1-opts-${qIndex}">`;

        item.options.forEach((opt, optIndex) => {
            html += `<button class="option-btn" onclick="checkPart1(${qIndex}, ${optIndex})">${opt}</button>`;
        });

        html += `</div><div class="feedback-msg" id="p1-fb-${qIndex}"></div>`;
        card.innerHTML = html;
        container.appendChild(card);
    });
}

// Kiểm tra đáp án Phần I
function checkPart1(qIndex, selectedIndex) {
    const optsContainer = document.getElementById(`p1-opts-${qIndex}`);
    const buttons = optsContainer.querySelectorAll('.option-btn');
    const feedback = document.getElementById(`p1-fb-${qIndex}`);
    const correctIndex = part1Questions[qIndex].answer;

    // Vô hiệu hóa tất cả nút của câu này
    buttons.forEach(btn => btn.disabled = true);

    answeredCount++;
    if (selectedIndex === correctIndex) {
        buttons[selectedIndex].classList.add('correct');
        feedback.textContent = "✅ Chính xác! Bạn đã chọn đúng đáp án.";
        feedback.className = "feedback-msg show ok";
        correctCount++;
    } else {
        buttons[selectedIndex].classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        const correctText = part1Questions[qIndex].options[correctIndex];
        feedback.textContent = `❌ Sai rồi! Đáp án đúng là: ${correctText}`;
        feedback.className = "feedback-msg show err";
        wrongCount++;
    }

    updateStats();
}

// Render Phần II
function renderPart2() {
    const container = document.getElementById('part2-container');
    container.innerHTML = '';

    part2Questions.forEach((qItem, qIndex) => {
        const card = document.createElement('div');
        card.className = 'card';

        let html = `
            <div class="q-title">${qItem.title}</div>
            <div class="quote-box">${qItem.quote}</div>
        `;

        qItem.items.forEach((subItem, subIndex) => {
            html += `
                <div class="tf-item" id="p2-row-${qIndex}-${subIndex}">
                    <div class="tf-statement">${subItem.text}</div>
                    <div class="tf-actions">
                        <button class="tf-btn" id="p2-btn-t-${qIndex}-${subIndex}" onclick="checkPart2(${qIndex}, ${subIndex}, true)">Đúng</button>
                        <button class="tf-btn" id="p2-btn-f-${qIndex}-${subIndex}" onclick="checkPart2(${qIndex}, ${subIndex}, false)">Sai</button>
                        <div class="tf-status" id="p2-st-${qIndex}-${subIndex}"></div>
                    </div>
                </div>
            `;
        });

        card.innerHTML = html;
        container.appendChild(card);
    });
}

// Kiểm tra đáp án Phần II
function checkPart2(qIndex, subIndex, userChoice) {
    const btnT = document.getElementById(`p2-btn-t-${qIndex}-${subIndex}`);
    const btnF = document.getElementById(`p2-btn-f-${qIndex}-${subIndex}`);
    const statusEl = document.getElementById(`p2-st-${qIndex}-${subIndex}`);
    const actualAnswer = part2Questions[qIndex].items[subIndex].isTrue;

    btnT.disabled = true;
    btnF.disabled = true;

    answeredCount++;
    if (userChoice === actualAnswer) {
        if (userChoice) btnT.classList.add('selected-correct');
        else btnF.classList.add('selected-correct');

        statusEl.textContent = "✅ Đúng";
        statusEl.style.color = "#15803d";
        correctCount++;
    } else {
        if (userChoice) {
            btnT.classList.add('selected-wrong');
            btnF.classList.add('selected-correct');
        } else {
            btnF.classList.add('selected-wrong');
            btnT.classList.add('selected-correct');
        }

        statusEl.textContent = `❌ Sai (${actualAnswer ? 'Đúng' : 'Sai'})`;
        statusEl.style.color = "#b91c1c";
        wrongCount++;
    }

    updateStats();
}

// Làm lại từ đầu
function resetQuiz() {
    answeredCount = 0;
    correctCount = 0;
    wrongCount = 0;
    renderPart1();
    renderPart2();
    updateStats();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Khởi chạy ban đầu
renderPart1();
renderPart2();
updateStats();