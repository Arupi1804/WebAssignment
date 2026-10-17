/* BÀI B — VIẾT CODE: Lọc tin và đăng tin nhanh (news.html)
   Viết code theo đặc tả.
   Không sửa news.html, không sửa css; chỉ viết JavaScript trong file này. */

// ---------- ĐÃ CHO SẴN (không sửa) ----------
// Chặn việc gửi form tìm kiếm khi nhấn Enter, để trang không bị tải lại.
document.querySelector("#searchbar form").addEventListener("submit", (e) => e.preventDefault());

// ---------- PHẦN BẠN VIẾT ----------

const oTimKiem = document.getElementById("o-tim-kiem");
const dsTin = document.getElementById("list");
const boDem = document.getElementById("bo-dem");
const khongThay = document.getElementById("khong-thay");
const oTieuDe = document.getElementById("tin-tieu-de");
const oNoiDung = document.getElementById("tin-noi-dung");
const nutDang = document.getElementById("nut-dang");
const baoLoi = document.getElementById("bao-loi");

function capNhatDanhSach() {
	const tuKhoa = oTimKiem.value;
	const tuKhoaThuong = tuKhoa.toLowerCase();
	const cacTin = dsTin.querySelectorAll("li");
	let soTinHien = 0;

	for (const tin of cacTin) {
		const tieuDe = tin.querySelector("h3").textContent;
		const noiDung = tin.querySelector("p").textContent;
		const khop = `${tieuDe} ${noiDung}`.toLowerCase().includes(tuKhoaThuong);
		tin.classList.toggle("an", !khop);
		if (khop) {
			soTinHien++;
		}
	}

	boDem.textContent = `Đang hiển thị ${soTinHien}/${cacTin.length} tin`;
	khongThay.textContent = tuKhoa === ""
		? ""
		: `Không tìm thấy tin nào cho "${tuKhoa}"`;
	khongThay.classList.toggle("an", soTinHien !== 0 || tuKhoa === "");
}

// F1 + F2 + F3. Cập nhật bộ đếm, lọc và thông báo không tìm thấy.
oTimKiem.addEventListener("keyup", capNhatDanhSach);
capNhatDanhSach();

// F4. Một trình lắng nghe duy nhất xử lý các nút hiện tại và được thêm sau này.
dsTin.addEventListener("click", (e) => {
	const nut = e.target.closest("button.more");
	if (nut === null || !dsTin.contains(nut)) {
		return;
	}

	const doan = nut.parentNode.querySelector("p");
	const dangMo = doan.classList.toggle("day-du");
	nut.textContent = dangMo ? "Thu gọn <<" : "Read more >>";
});

// F5. Nút #nut-dang: kiểm tra dữ liệu, tạo <li> mới, chèn vào đầu #list.
nutDang.addEventListener("click", () => {
	if (oTieuDe.value === "" || oNoiDung.value === "") {
		baoLoi.textContent = "Vui lòng nhập đủ tiêu đề và nội dung.";
		return;
	}

	const tinMoi = document.createElement("li");
	const ngay = document.createElement("span");
	const tieuDe = document.createElement("h3");
	const noiDung = document.createElement("p");
	const nutMo = document.createElement("button");

	ngay.className = "time";
	ngay.textContent = homNay();
	tieuDe.textContent = oTieuDe.value;
	noiDung.textContent = oNoiDung.value;
	nutMo.type = "button";
	nutMo.className = "more";
	nutMo.textContent = "Read more >>";
	tinMoi.append(ngay, tieuDe, noiDung, nutMo);
	dsTin.prepend(tinMoi);

	oTieuDe.value = "";
	oNoiDung.value = "";
	baoLoi.textContent = "";
	capNhatDanhSach();
});
