// VI: Tạo một đoạn chữ thường với tông màu cho trước. | EN: Build a plain text segment with the given tone.
export function text(content, tone = "text") {
  // VI: Trả về đoạn chữ kèm tông màu. | EN: Return the text segment with its tone.
  return { text: content, tone };
}

// VI: Tạo đoạn chữ bấm được để chạy một lệnh trong terminal. | EN: Build a clickable segment that runs a terminal command.
export function command(label, run) {
  // VI: Gắn hành động chạy lệnh và mã ổn định để nhận diện khi trỏ chuột. | EN: Attach the command action and a stable id for pointer highlighting.
  return { text: label, tone: "link", link: { id: `run:${run}`, run } };
}

// VI: Tạo đoạn chữ bấm được để mở một địa chỉ bên ngoài. | EN: Build a clickable segment that opens an external address.
export function external(label, href) {
  // VI: Gắn địa chỉ ngoài và mã ổn định để nhận diện khi trỏ chuột. | EN: Attach the external address and a stable id for pointer highlighting.
  return { text: label, tone: "link", link: { id: `href:${href}`, href } };
}

// VI: Ghép nhiều đoạn thành một dòng hoàn chỉnh. | EN: Join several segments into one complete line.
export function line(...segments) {
  // VI: Làm phẳng mảng lồng nhau và bỏ giá trị rỗng. | EN: Flatten nested arrays and drop empty values.
  return { segments: segments.flat().filter(Boolean) };
}

// VI: Chuyển một dòng terminal thành chuỗi thuần để hiển thị dự phòng. | EN: Turn a terminal line into plain text for the fallback view.
export function lineToText(line) {
  // VI: Nối nội dung của mọi đoạn trong dòng. | EN: Join the text of every segment in the line.
  return line.segments.map((segment) => segment.text).join("");
}

// VI: Ngắt một đoạn văn dài thành nhiều dòng vừa số cột cho trước. | EN: Break a long paragraph into lines that fit the given column count.
export function wrap(content, width = 74) {
  // VI: Tách câu thành từng từ để ngắt theo ranh giới từ. | EN: Split the sentence into words so breaks land on word boundaries.
  const words = content.split(" ");
  // VI: Chứa các dòng đã ngắt. | EN: Holds the produced lines.
  const rows = [];
  // VI: Dòng đang xây dựng. | EN: The line currently being built.
  let current = "";
  // VI: Duyệt từng từ. | EN: Walk through each word.
  for (const word of words) {
    // VI: Từ đầu tiên luôn mở dòng mới. | EN: The first word always starts a fresh line.
    if (!current) {
      // VI: Gán từ vào dòng hiện tại. | EN: Assign the word to the current line.
      current = word;
      // VI: Sang từ kế tiếp. | EN: Move to the next word.
      continue;
    }
    // VI: Nếu vẫn vừa thì nối thêm vào dòng hiện tại. | EN: If it still fits, append it to the current line.
    if (current.length + 1 + word.length <= width) {
      // VI: Nối bằng một dấu cách. | EN: Join with a single space.
      current = `${current} ${word}`;
    } else {
      // VI: Đẩy dòng hiện tại vào kết quả. | EN: Push the finished line into the result.
      rows.push(current);
      // VI: Mở dòng mới bằng từ vừa tràn. | EN: Start a new line with the overflowing word.
      current = word;
    }
  }
  // VI: Đẩy dòng cuối cùng nếu còn nội dung. | EN: Push the final line when it holds content.
  if (current) rows.push(current);
  // VI: Trả về danh sách dòng. | EN: Return the list of lines.
  return rows;
}

// VI: Chuyển một đoạn văn thành nhiều dòng cùng tông màu. | EN: Turn a paragraph into several lines sharing one tone.
export function paragraph(content, tone = "text", width = 74) {
  // VI: Ngắt văn bản rồi bọc mỗi dòng thành một dòng terminal. | EN: Break the text then wrap each piece as a terminal line.
  return wrap(content, width).map((row) => line(text(row, tone)));
}
