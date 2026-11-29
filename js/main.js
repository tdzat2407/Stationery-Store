function hienThongBao(noiDung, laLoi = false) {
    let khungToast = document.getElementById("khung-toast-calmpage");
    if (!khungToast) {
        khungToast = document.createElement("div");
        khungToast.id = "khung-toast-calmpage";
        document.body.appendChild(khungToast);
    }

    const theToast = document.createElement("div");
    theToast.className = "toast-item" + (laLoi ? " toast-loi" : "");
    theToast.innerText = noiDung;
    khungToast.appendChild(theToast);

    setTimeout(() => {
        theToast.classList.add("toast-an");
        setTimeout(() => theToast.remove(), 300);
    }, 2600);
}

window.alert = function(msg) {
    const laCanhBao = /sai|không khớp|cần đăng nhập|lỗi/i.test(msg);
    hienThongBao(msg, laCanhBao);
};
const hopThoai = document.getElementById("hop-thoai-auth");
const nutDong = document.getElementById("nut-dong-modal");
const tieudeform = document.getElementById("tieu-de-form");
const nhomten = document.getElementById("nhom-ten");
const nutguiform = document.getElementById("nut-gui-form");
const formtaikhoan = document.getElementById("form-tai-khoan");
const tenhienthi = document.getElementById("ten-hien-thi");
const menuUser = document.getElementById("menu-user");

let cheDoHienTai = "dang-nhap";
let dangChoThanhToan = false;
function dongPopupMuot(modal) {
    if (!modal || modal.style.display === "none") return;
    const khungNoiDung = modal.querySelector(".khung-form, .khung-gio-hang, .khung-chi-tiet-sp");
    if (khungNoiDung) {
        khungNoiDung.classList.add("dang-dong-popup");
        setTimeout(() => {
            khungNoiDung.classList.remove("dang-dong-popup");
            modal.style.display = "none";
        }, 200);
    } else {
        modal.style.display = "none";
    }
}
function moForm(chedo) {
    cheDoHienTai = chedo;
    hopThoai.style.display = "flex";
    const dongChuyen = document.getElementById("chuyen-che-do-auth");
    const labelTen = nhomten.querySelector("label");
    const labelPass = document.getElementById("nhap-pass").previousElementSibling;

    if (labelTen) labelTen.innerText = "Tên hiển thị:";
    if (labelPass) labelPass.innerText = "Mật khẩu:";

    if (chedo === "dang-ky") {
        tieudeform.innerText = "Đăng ký tài khoản";
        nhomten.style.display = "block";
        document.getElementById("nhap-ten").required = true;
        nutguiform.innerText = "Đăng ký";

        if (dongChuyen) {
            dongChuyen.style.display = "block";
            dongChuyen.innerHTML = 'Đã có tài khoản? <a href="#" onclick="moForm(\'dang-nhap\'); return false;">Đăng nhập</a>';
        }
    }
    else if (chedo === "quen-mat-khau") {
        tieudeform.innerText = "Khôi phục mật khẩu";
        nhomten.style.display = "block";
        document.getElementById("nhap-ten").required = true;
        if (labelTen) labelTen.innerText = "Tên hiển thị (để xác minh):";
        if (labelPass) labelPass.innerText = "Mật khẩu mới:";
        nutguiform.innerText = "Đặt lại mật khẩu";

        if (dongChuyen) {
            dongChuyen.style.display = "block";
            dongChuyen.innerHTML = 'Nhớ ra mật khẩu rồi sao? <a href="#" onclick="moForm(\'dang-nhap\'); return false;">Quay lại đăng nhập</a>';
        }
    }
    else if (chedo === "sua-info") {
        const userCu = JSON.parse(localStorage.getItem("userHienTai"));
        if (userCu) {
            document.getElementById("nhap-ten").value = userCu.ten;
            document.getElementById("nhap-user").value = userCu.user;
        }
        tieudeform.innerText = "Chỉnh sửa thông tin";
        nhomten.style.display = "block";
        document.getElementById("nhap-ten").required = true;
        nutguiform.innerText = "Lưu thay đổi";

        if (dongChuyen) {
            dongChuyen.style.display = "none";
        }
    }
    else {
        tieudeform.innerText = "Đăng nhập";
        nhomten.style.display = "none";
        document.getElementById("nhap-ten").required = false;
        nutguiform.innerText = "Đăng nhập";

        if (dongChuyen) {
            dongChuyen.style.display = "block";
            dongChuyen.innerHTML = `
                <a href="#" onclick="moForm('quen-mat-khau'); return false;" style="display:block; margin-bottom:8px; font-weight:500;">Quên mật khẩu?</a>
                Chưa có tài khoản? <a href="#" onclick="moForm('dang-ky'); return false;">Đăng ký ngay</a>
            `;
        }
    }
}
nutDong.onclick = function()
{
   dongPopupMuot(hopThoai);
    dangChoThanhToan = false;
}
window.onclick = function(e) {
    if (e.target === hopThoai) {
        dongPopupMuot(hopThoai);
        dangChoThanhToan = false;
    }
};

function capNhatgiaodienUser () {
    const userDaDangNhap = JSON.parse(localStorage.getItem("userHienTai"));
    if (userDaDangNhap)
    {
        tenhienthi.innerText = "👤 Xin chào, " + userDaDangNhap.ten + " ▾";
        menuUser.innerHTML = `
        <a href="#" onclick="moChiTietDonHangDaDat(false); return false;">Đơn hàng gần nhất</a>
        <a href="#" onclick="moForm('sua-info'); return false;">Sửa thông tin</a>
        <a href="#" onclick="dangXuat(); return false;">Đăng xuất</a>
        `;
    }
    else {
        tenhienthi.innerText = "👤 Xin chào ▾";
        menuUser.innerHTML = `
        <a href="#" onclick="moChiTietDonHangDaDat(false); return false;">Đơn hàng gần nhất</a>
        <a href="#" onclick="moForm('dang-nhap'); return false;">Đăng nhập</a>
        <a href="#" onclick="moForm('dang-ky'); return false;">Đăng ký</a>
        `;
    }
}
function dangXuat ()
{
    localStorage.removeItem("userHienTai");
    capNhatgiaodienUser();
}

formtaikhoan.onsubmit = function(e) {
    e.preventDefault(); // ngan tai lai lm mat data
    const ten = document.getElementById("nhap-ten").value.trim();
    const user = document.getElementById("nhap-user").value.trim();
    const pass = document.getElementById("nhap-pass").value.trim();

    if (cheDoHienTai === "dang-ky") {
        const taiKhoanMoi = { ten: ten, user: user, pass: pass };
        localStorage.setItem("taiKhoanDaLuu", JSON.stringify(taiKhoanMoi));
        localStorage.setItem("userHienTai", JSON.stringify(taiKhoanMoi));
        alert("Đăng ký thành công!");
    }
    else if (cheDoHienTai === "dang-nhap") {
        const taiKhoanGoc = JSON.parse(localStorage.getItem("taiKhoanDaLuu"));
        if (taiKhoanGoc && taiKhoanGoc.user === user && taiKhoanGoc.pass === pass) {
            localStorage.setItem("userHienTai", JSON.stringify(taiKhoanGoc));
            alert("Đăng nhập thành công!");
        }
        else {
            alert("Tên đăng nhập hoặc mật khẩu sai (bạn nhớ Đăng ký trước nhé)!");
            return;
        }
    }
    else if (cheDoHienTai === "sua-info") {
        const userCu = JSON.parse(localStorage.getItem("userHienTai"));
        userCu.ten = ten;
        userCu.user = user;
        userCu.pass = pass;
        localStorage.setItem("taiKhoanDaLuu", JSON.stringify(userCu));
        localStorage.setItem("userHienTai", JSON.stringify(userCu));
        alert("Đã cập nhật thông tin!");
    }
    else if (cheDoHienTai === "quen-mat-khau") {
        const taiKhoanGoc = JSON.parse(localStorage.getItem("taiKhoanDaLuu"));
        if (taiKhoanGoc && taiKhoanGoc.user === user && taiKhoanGoc.ten.toLowerCase() === ten.toLowerCase()) {
            taiKhoanGoc.pass = pass; // Cập nhật mật khẩu mới
            localStorage.setItem("taiKhoanDaLuu", JSON.stringify(taiKhoanGoc));
            alert("Đặt lại mật khẩu thành công! Mời bạn đăng nhập bằng mật khẩu mới.");
            formtaikhoan.reset();
            moForm("dang-nhap");
            return;
        }
        else {
            alert("Tên đăng nhập hoặc Tên hiển thị xác minh không khớp!");
            return;
        }
    }

    formtaikhoan.reset();
    hopThoai.style.display = dongPopupMuot(hopThoai);
    capNhatgiaodienUser();

    if(dangChoThanhToan){
        dangChoThanhToan = false;
        moGioHang();
    }
};
  capNhatgiaodienUser();
    window.addEventListener("pageshow", capNhatgiaodienUser);

// chia phần products thành pages cho products.html
const SP_MOI_TRANG = 20;
let trangHienTai = 1;
let danhMucHienTai = "tat-ca";

const oTimKiem = document.getElementById("o-tim-kiem");
const oSapXepGia = document.getElementById("sap-xep-gia");
const khungDanhSachGoc = document.getElementById("danh-sach-sp");
if (khungDanhSachGoc) {
    khungDanhSachGoc.querySelectorAll(".o-sp").forEach((sp, index) => {
        sp.dataset.thuTuGoc = index;
    });
}

function layGiaSoCuaSp(sp) {
    const theGia = sp.querySelector(".gia");
    return theGia ? (parseInt(theGia.innerText.replace(/\D/g, "")) || 0) : 0;
}

function xoaDauTiengViet(chuoi) {
    if (!chuoi) return "";
    return chuoi
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/đ/g, "d")
        .replace(/Đ/g, "D")
        .toLowerCase()
        .trim();
}

function sanPhamKhopDieuKien(sp) {
    const tuKhoa = xoaDauTiengViet(oTimKiem ? oTimKiem.value : "");
    const loaiCuaSp = sp.getAttribute("data-loai");
    const tenSp = xoaDauTiengViet(sp.querySelector("h3").innerText);

    const khopDanhMuc = danhMucHienTai === "tat-ca" || loaiCuaSp === danhMucHienTai;
    const khopTuKhoa = !tuKhoa || tenSp.includes(tuKhoa);

    return khopDanhMuc && khopTuKhoa;
}

function veNutPhanTrang(tongTrang) {
    const khungPhanTrang = document.getElementById("product-pages");
    if (!khungPhanTrang) return;

    khungPhanTrang.innerHTML = "";
    if (tongTrang <= 1) return;

    for (let i = 1; i <= tongTrang; i++) {
        const nut = document.createElement("button");
        nut.type = "button";
        nut.innerText = i;
        nut.className = "product-page-button" + (i === trangHienTai ? " current-page" : "");
        nut.onclick = function () {
            trangHienTai = i;
            capNhatHienThiSp(false);
            document.getElementById("trang-san-pham")?.scrollIntoView({ behavior: "smooth" });
        };
        khungPhanTrang.appendChild(nut);
    }
}

function capNhatHienThiSp(resetTrang = false) {
    const khungDanhSach = document.getElementById("danh-sach-sp");
    if (!khungDanhSach) return;

    if (resetTrang) trangHienTai = 1;

    const tatCaSp = Array.from(khungDanhSach.querySelectorAll(".o-sp"));
    let spHopLe = tatCaSp.filter(sanPhamKhopDieuKien);

    // Sắp xếp theo giá hoặc trả về đúng thứ tự gốc ban đầu
    const kieuSapXep = oSapXepGia ? oSapXepGia.value : "mac-dinh";
    if (kieuSapXep === "tang-dan") {
        spHopLe.sort((a, b) => layGiaSoCuaSp(a) - layGiaSoCuaSp(b));
    } else if (kieuSapXep === "giam-dan") {
        spHopLe.sort((a, b) => layGiaSoCuaSp(b) - layGiaSoCuaSp(a));
    } else {
        spHopLe.sort((a, b) => Number(a.dataset.thuTuGoc) - Number(b.dataset.thuTuGoc));
    }

    // Cập nhật lại thứ tự thẻ sản phẩm trên giao diện
    spHopLe.forEach(sp => khungDanhSach.appendChild(sp));

    const tongTrang = Math.max(1, Math.ceil(spHopLe.length / SP_MOI_TRANG));
    if (trangHienTai > tongTrang) trangHienTai = tongTrang;

    const batDau = (trangHienTai - 1) * SP_MOI_TRANG;
    const ketThuc = batDau + SP_MOI_TRANG;
    const spTrangNay = new Set(spHopLe.slice(batDau, ketThuc));

    tatCaSp.forEach((sp) => {
        sp.style.display = spTrangNay.has(sp) ? "" : "none";
    });

    veNutPhanTrang(tongTrang);
}

function locDanhMuc(loaiCanLoc, nutDuocBam) {
    const tatCaNut = document.querySelectorAll(".nut-loc");
    const nutTatca = tatCaNut[0];
    const dangChonChinhNo = nutDuocBam.classList.contains("dang-chon") && loaiCanLoc != "tat-ca";
    tatCaNut.forEach(nut => nut.classList.remove("dang-chon"));
    if (dangChonChinhNo) {
        nutTatca.classList.add("dang-chon");
        danhMucHienTai = "tat-ca";
    } else {
        nutDuocBam.classList.add("dang-chon");
        danhMucHienTai = loaiCanLoc;
    }
    capNhatHienThiSp(true);
}

// Phần lọc tìm kiếm & sắp xếp giá
if (oTimKiem) {
    oTimKiem.oninput = function () {
        capNhatHienThiSp(true);
    };
}

if (oSapXepGia) {
    oSapXepGia.onchange = function () {
        capNhatHienThiSp(true);
    };
}

if (document.getElementById("danh-sach-sp")) {
    capNhatHienThiSp(true);
}
// phần lọc tìm kiếm sp
if (oTimKiem) {
    oTimKiem.oninput = function () {
        capNhatHienThiSp(true);
    };
}

if (document.getElementById("danh-sach-sp")) {
    capNhatHienThiSp(true);
}

// HÀM DÙNG CHUNG LƯU SẢN PHẨM VÀO GIỎ HÀNG (LOCALSTORAGE)
function luuVaoGioHang(ten, giaSo, anh, soLuong) {
    let gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    const viTriTonTai = gioHang.findIndex(item => item.ten === ten);

    if (viTriTonTai !== -1) {
        gioHang[viTriTonTai].soLuong += soLuong;
    } else {
        gioHang.push({ ten, gia: giaSo, anh, soLuong });
    }

    localStorage.setItem('gioHangCalmPage', JSON.stringify(gioHang));
    capNhatSoLuongTrenIcon();
    const nutGioHang = document.querySelector('.gio-hang');
    if (nutGioHang) {
        nutGioHang.classList.remove('gio-hang-rung');
        void nutGioHang.offsetWidth; 
        nutGioHang.classList.add('gio-hang-rung');
    }
    hienThongBao(`✓ Đã thêm ${soLuong} "${ten}" vào giỏ hàng!`);
}

// TỰ ĐỘNG BẮT SỰ KIỆN CHO MỌI SẢN PHẨM (HIỆN TẠI & TƯƠNG LAI)
document.addEventListener('click', function (e) {
    // Trường hợp A: Bấm vào hình ảnh hoặc tên sản phẩm -> Mở Popup chi tiết
    if (e.target.matches('.o-sp img, .o-sp h3')) {
        moChiTietSp(e.target);
    }

    // Trường hợp B: Bấm vào nút "Thêm vào giỏ hàng" bên ngoài thẻ -> Thêm 1 món
    if (e.target.matches('.nut-them-gio')) {
        const theSp = e.target.closest('.o-sp');
        const ten = theSp.querySelector('h3').innerText;
        const giaSo = parseInt(theSp.querySelector('.gia').innerText.replace(/\D/g, '')) || 0;
        const anh = theSp.querySelector('img').getAttribute('src');

        luuVaoGioHang(ten, giaSo, anh, 1);
    }
});

// LOGIC POPUP CHI TIẾT SẢN PHẨM (NHIỀU ẢNH + SỐ LƯỢNG)
function moChiTietSp(phanTu) {
    const theSp = phanTu.closest('.o-sp');
    const anhMacDinh = theSp.querySelector('img').getAttribute('src');
    const ten = theSp.querySelector('h3').innerText;
    const gia = theSp.querySelector('.gia').innerText;
    const loai = theSp.getAttribute('data-loai') || 'CalmPage';
    const moTa = theSp.getAttribute('data-mota') || 'Sản phẩm chính hãng được tuyển chọn tại CalmPage.';

    document.getElementById('ct-anh-chinh').src = anhMacDinh;
    document.getElementById('ct-ten').innerText = ten;
    document.getElementById('ct-gia').innerText = gia;
    document.getElementById('ct-hang').innerText = loai;
    document.getElementById('ct-mota').innerText = moTa;
    document.getElementById('ct-so-luong').value = 1;

    // Luôn đặt ảnh chính lên đầu, nối thêm các ảnh phụ (nếu có)
    const khuAnhNho = document.getElementById('ct-danh-sach-anh');
    khuAnhNho.innerHTML = '';

    const chuoiAnhPhu = theSp.getAttribute('data-anh-phu');
    const mangAnhPhu = chuoiAnhPhu
        ? chuoiAnhPhu.split(',').map(link => link.trim()).filter(link => link && link !== anhMacDinh)
        : [];
    const danhSachAnh = [anhMacDinh, ...mangAnhPhu];

    danhSachAnh.forEach((duongDan, viTri) => {
        const anhNho = document.createElement('img');
        anhNho.src = duongDan;
        if (viTri === 0) anhNho.classList.add('dang-xem');

        anhNho.onclick = function () {
            document.getElementById('ct-anh-chinh').src = duongDan;
            khuAnhNho.querySelectorAll('img').forEach(img => img.classList.remove('dang-xem'));
            anhNho.classList.add('dang-xem');
        };

        khuAnhNho.appendChild(anhNho);
    });

    document.getElementById('modal-chi-tiet').style.display = 'flex';
}

function doiSoLuongCt(buocNhay) {
    const oSoLuong = document.getElementById('ct-so-luong');
    let giaTri = (parseInt(oSoLuong.value) || 1) + buocNhay;
    oSoLuong.value = giaTri < 1 ? 1 : giaTri;
}

function dongChiTietSp(event, batBuocDong = false) {
    const modal = document.getElementById('modal-chi-tiet');
    if (batBuocDong || event.target === modal) {
        dongPopupMuot(modal);
    }
}

function themTuPopupVaoGio() {
    const ten = document.getElementById('ct-ten').innerText;
    const giaSo = parseInt(document.getElementById('ct-gia').innerText.replace(/\D/g, '')) || 0;
    const anh = document.getElementById('ct-anh-chinh').src;
    const soLuong = parseInt(document.getElementById('ct-so-luong').value) || 1;

    luuVaoGioHang(ten, giaSo, anh, soLuong);
    dongChiTietSp(null, true);
}

//  HỆ THỐNG GIỎ HÀNG (HIỂN THỊ, TĂNG/GIẢM, XÓA, THANH TOÁN)
function capNhatSoLuongTrenIcon() {
    const gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    const tongMon = gioHang.reduce((tong, item) => tong + item.soLuong, 0);
    const theBadge = document.getElementById('so-luong-gio');
    if (theBadge) {
        theBadge.innerText = tongMon;
    }
}

// Tự động cập nhật số lượng trên icon 🛒 ngay khi vừa mở hoặc chuyển trang
document.addEventListener('DOMContentLoaded', capNhatSoLuongTrenIcon);

function moGioHang() {
    veGiaoDienGioHang();
    document.getElementById('modal-gio-hang').style.display = 'flex';
}

function dongGioHang(event, batBuocDong = false) {
    const modal = document.getElementById('modal-gio-hang');
    if (batBuocDong || event.target === modal) {
      dongPopupMuot(modal);
    }
}

function veGiaoDienGioHang() {
    const gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    const khungDanhSach = document.getElementById('noi-dung-gio-hang');
    const khuChanGio = document.getElementById('chan-gio-hang');
    const theTongTien = document.getElementById('tong-tien-gio');

    if (!khungDanhSach) return;

    if (gioHang.length === 0) {
        khungDanhSach.innerHTML = '<p class="gio-trong">Giỏ hàng của bạn đang trống. Hãy chọn vài món đồ xinh xắn nhé!</p>';
        khuChanGio.style.display = 'none';
        return;
    }

    khuChanGio.style.display = 'block';
    khungDanhSach.innerHTML = '';
    let tongTien = 0;

    gioHang.forEach((mon, index) => {
        const thanhTien = mon.gia * mon.soLuong;
        tongTien += thanhTien;

        const dongSp = document.createElement('div');
        dongSp.className = 'mon-trong-gio';
        dongSp.innerHTML = `
            <img src="${mon.anh}" alt="${mon.ten}">
            <div class="thong-tin-mon-gio">
                <h4>${mon.ten}</h4>
                <p>${mon.gia.toLocaleString('vi-VN')}đ</p>
            </div>
            <div class="cum-nut-gio">
                <button type="button" onclick="doiSoLuongTrongGio(${index}, -1)">-</button>
                <span>${mon.soLuong}</span>
                <button type="button" onclick="doiSoLuongTrongGio(${index}, 1)">+</button>
            </div>
            <button type="button" class="nut-xoa-mon" title="Xóa món" onclick="xoaMonTrongGio(${index})">🗑️</button>
        `;
        khungDanhSach.appendChild(dongSp);
    });

    theTongTien.innerText = tongTien.toLocaleString('vi-VN') + 'đ';
}

function doiSoLuongTrongGio(viTri, thayDoi) {
    let gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    if (!gioHang[viTri]) return;

    gioHang[viTri].soLuong += thayDoi;
    if (gioHang[viTri].soLuong <= 0) {
        gioHang.splice(viTri, 1); // Giảm về 0 thì tự xóa khỏi giỏ
    }

    localStorage.setItem('gioHangCalmPage', JSON.stringify(gioHang));
    capNhatSoLuongTrenIcon();
    veGiaoDienGioHang();
}

function xoaMonTrongGio(viTri) {
    let gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    gioHang.splice(viTri, 1);
    localStorage.setItem('gioHangCalmPage', JSON.stringify(gioHang));
    capNhatSoLuongTrenIcon();
    veGiaoDienGioHang();
}

function taoModalThanhToanNeuChuaCo() {
    let modal = document.getElementById("modal-thanh-toan-calmpage");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "modal-thanh-toan-calmpage";
    modal.className = "lop-phu-modal";
    modal.innerHTML = `
        <div class="khung-form" style="width: 92%; max-width: 480px; max-height: 90vh; overflow-y: auto;">
            <span class="nut-dong" onclick="dongPopupMuot(document.getElementById('modal-thanh-toan-calmpage'))">&times;</span>
            <div id="noi-dung-modal-thanh-toan"></div>
        </div>
    `;
    modal.addEventListener("click", function (e) {
        if (e.target === modal) dongPopupMuot(modal);
    });
    document.body.appendChild(modal);
    return modal;
}

function datHangCalmPage() {
    const gioHang = JSON.parse(localStorage.getItem('gioHangCalmPage')) || [];
    if (gioHang.length === 0) return;

    const userHienTai = JSON.parse(localStorage.getItem('userHienTai'));
    if (!userHienTai) {
        alert('Bạn cần đăng nhập tài khoản trước khi thanh toán nhé!');
        dongGioHang(null, true);
        dangChoThanhToan = true;
        if (typeof moForm === 'function') {
            moForm('dang-nhap');
        }
        return;
    }

    dongGioHang(null, true);
    const modal = taoModalThanhToanNeuChuaCo();
    const khungNoiDung = document.getElementById("noi-dung-modal-thanh-toan");

    const tamTinh = gioHang.reduce((sum, item) => sum + item.gia * item.soLuong, 0);
    const phiShip = 18000;
    const tongThanhToan = tamTinh + phiShip;

    const htmlDanhSachMon = gioHang.map(item => `
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; padding:5px 0; border-bottom:1px dashed #dce7e7; font-size:13.5px;">
            <span style="color:#2f4842; flex:1;">${item.ten} <strong>x${item.soLuong}</strong></span>
            <span style="font-weight:600; color:#27705a; white-space:nowrap;">${(item.gia * item.soLuong).toLocaleString("vi-VN")}đ</span>
        </div>
    `).join("");

    khungNoiDung.innerHTML = `
        <h2 style="text-align:center; color:#27705a; margin-bottom:16px;">Xác nhận thanh toán</h2>
        <form id="form-xac-nhan-don">
            <div class="nhom-nhap">
                <label>Họ tên người nhận:</label>
                <input type="text" id="tt-ho-ten" value="${userHienTai.ten || ""}" required>
            </div>
            <div class="nhom-nhap">
                <label>Số điện thoại:</label>
                <input type="tel" id="tt-sdt" placeholder="Ví dụ: 0909 123 456" required>
            </div>
            <div class="nhom-nhap">
                <label>Địa chỉ giao hàng:</label>
                <input type="text" id="tt-dia-chi" placeholder="Số nhà, đường, phường/xã, quận/huyện..." required>
            </div>
            <div class="nhom-nhap">
                <label>Phương thức thanh toán:</label>
                <select id="tt-phuong-thuc" style="width:100%; padding:10px 12px; border:1px solid #CBDADA; border-radius:8px; background:#fff;">
                    <option value="Thanh toán khi nhận hàng (COD)">Thanh toán khi nhận hàng (COD)</option>
                    <option value="Chuyển khoản ngân hàng / Ví điện tử">Chuyển khoản ngân hàng / Ví điện tử</option>
                </select>
            </div>

            <!-- Bảng kê chi tiết món + phí ship 18k đặt ngay trước nút Hoàn tất -->
            <div style="background:#f7f5ef; padding:12px 14px; border-radius:12px; margin:16px 0; border:1px solid #dce7e7;">
                <div style="font-weight:700; font-size:14px; color:#163b30; margin-bottom:6px;">Chi tiết đơn hàng:</div>
                ${htmlDanhSachMon}
                <div style="display:flex; justify-content:space-between; font-size:13.5px; color:#526363; padding-top:8px;">
                    <span>Tạm tính:</span>
                    <span>${tamTinh.toLocaleString("vi-VN")}đ</span>
                </div>
                <div style="display:flex; justify-content:space-between; font-size:13.5px; color:#526363; padding-top:4px;">
                    <span>Phí vận chuyển:</span>
                    <span>${phiShip.toLocaleString("vi-VN")}đ</span>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; font-size:15.5px; font-weight:700; color:#163b30; border-top:1px solid #cbdada; margin-top:8px; padding-top:8px;">
                    <span>Tổng thanh toán:</span>
                    <span style="color:#b84a27; font-size:18px;">${tongThanhToan.toLocaleString("vi-VN")}đ</span>
                </div>
            </div>

            <button type="submit" class="nut-xac-nhan">Hoàn tất đặt hàng</button>
        </form>
    `;

    modal.style.display = "flex";

    document.getElementById("form-xac-nhan-don").onsubmit = function (e) {
        e.preventDefault();
        const userDangNhap = JSON.parse(localStorage.getItem("userHienTai"));
        if (!userDangNhap) return;

        const donVuaDat = {
            taiKhoan: userDangNhap.user,
            maDon: "CP" + Math.floor(100000 + Math.random() * 900000),
            thoiGian: new Date().toLocaleString("vi-VN"),
            nguoiNhan: document.getElementById("tt-ho-ten").value.trim(),
            sdt: document.getElementById("tt-sdt").value.trim(),
            diaChi: document.getElementById("tt-dia-chi").value.trim(),
            phuongThuc: document.getElementById("tt-phuong-thuc").value,
            danhSachMon: gioHang,
            tamTinh: tamTinh,
            phiShip: phiShip,
            tongTien: tongThanhToan
        };

        localStorage.setItem("donHangGanNhatCalmPage", JSON.stringify(donVuaDat));
        localStorage.removeItem("gioHangCalmPage");
        capNhatSoLuongTrenIcon();

        hienThongBao("🎉 Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại CalmPage.");
        moChiTietDonHangDaDat(true);
    };
}

function moChiTietDonHangDaDat(vuaDatXong = false) {
    const modal = taoModalThanhToanNeuChuaCo();
    const khungNoiDung = document.getElementById("noi-dung-modal-thanh-toan");
    const userHienTai = JSON.parse(localStorage.getItem("userHienTai"));

    if (!userHienTai) {
        khungNoiDung.innerHTML = `
            <h2 style="text-align:center; color:#27705a; margin-bottom:12px;">Đơn hàng gần nhất</h2>
            <p style="text-align:center; color:#526363; font-size:15px; padding:28px 10px;">
                Bạn đăng nhập/ đăng ký trước nhé
            </p>
        `;
        modal.style.display = "flex";
        return;
    }

    const don = JSON.parse(localStorage.getItem("donHangGanNhatCalmPage"));

    if (!don || don.taiKhoan !== userHienTai.user) {
        khungNoiDung.innerHTML = `
            <h2 style="text-align:center; color:#27705a; margin-bottom:12px;">Đơn hàng gần nhất</h2>
            <p style="text-align:center; color:#7A8F8F; font-size:15px; padding:28px 10px;">
                Chưa có đơn hàng nào
            </p>
        `;
        modal.style.display = "flex";
        return;
    }

    const phiShipHienThi = don.phiShip !== undefined ? don.phiShip : 18000;
    const tamTinhHienThi = don.tamTinh !== undefined ? don.tamTinh : (don.tongTien - phiShipHienThi);

    const htmlDanhSachMon = don.danhSachMon.map(sp => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 0; border-bottom:1px dashed #e2ecec; font-size:13.5px;">
            <span>${sp.ten} <strong>x${sp.soLuong}</strong></span>
            <span style="font-weight:600; color:#27705a;">${(sp.gia * sp.soLuong).toLocaleString("vi-VN")}đ</span>
        </div>
    `).join("");

    khungNoiDung.innerHTML = `
        <div style="text-align:center; margin-bottom:14px;">
            <span style="display:inline-block; background:#eaf7f2; color:#27705a; font-weight:700; font-size:12px; padding:4px 12px; border-radius:999px; margin-bottom:6px;">
                ${vuaDatXong ? "✓ ĐẶT HÀNG THÀNH CÔNG" : "📦 THÔNG TIN ĐƠN HÀNG"}
            </span>
            <h2 style="color:#163b30; font-size:21px; margin:0;">Mã đơn: #${don.maDon}</h2>
            <p style="font-size:12.5px; color:#6c827b; margin-top:4px;">Thời gian đặt: ${don.thoiGian}</p>
        </div>

        <div style="background:#f7f5ef; padding:12px 14px; border-radius:10px; font-size:13.5px; line-height:1.6; margin-bottom:12px;">
            <div><strong>Người nhận:</strong> ${don.nguoiNhan} (${don.sdt})</div>
            <div><strong>Địa chỉ:</strong> ${don.diaChi}</div>
            <div><strong>Thanh toán:</strong> ${don.phuongThuc}</div>
        </div>

        <div style="margin-bottom:12px;">
            <div style="font-weight:700; font-size:14px; margin-bottom:6px; color:#163b30;">Sản phẩm đã đặt:</div>
            ${htmlDanhSachMon}
        </div>

        <div style="border-top:1px solid #dce7e7; padding-top:8px; font-size:13.5px; color:#526363;">
            <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                <span>Tạm tính:</span>
                <span>${tamTinhHienThi.toLocaleString("vi-VN")}đ</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
                <span>Phí vận chuyển:</span>
                <span>${phiShipHienThi.toLocaleString("vi-VN")}đ</span>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; font-size:16px; font-weight:700; color:#163b30;">
                <span>Tổng cộng:</span>
                <span style="color:#b84a27; font-size:19px;">${don.tongTien.toLocaleString("vi-VN")}đ</span>
            </div>
        </div>
    `;

    modal.style.display = "flex";
}
// XỬ LÝ FORM LIÊN HỆ TRÊN TRANG CONTACT.HTML

const formLienHe = document.querySelector('.contact-form');

if (formLienHe) {
    const oHoTen = formLienHe.querySelector('input[name="Tên"]');
    const oEmail = formLienHe.querySelector('input[name="email"]');
    const oNoiDung = formLienHe.querySelector('textarea[name="message"]');
    const hopLuuThongTin = formLienHe.querySelector('input[name="save_info"]');

    // Tự động điền lại Họ tên & Email nếu lần trước khách đã tick "Lưu thông tin"
    const thongTinDaLuu = JSON.parse(localStorage.getItem('thongTinLienHeCalmPage'));
    if (thongTinDaLuu) {
        if (oHoTen) oHoTen.value = thongTinDaLuu.ten || '';
        if (oEmail) oEmail.value = thongTinDaLuu.email || '';
        if (hopLuuThongTin) hopLuuThongTin.checked = true;
    }

    formLienHe.addEventListener('submit', function (e) {
        e.preventDefault(); // Chặn trình duyệt gửi POST gây lỗi 405

        const tenGui = oHoTen ? oHoTen.value.trim() : '';
        const emailGui = oEmail ? oEmail.value.trim() : '';

        // Xử lý ô tick lưu thông tin cho lần sau
        if (hopLuuThongTin && hopLuuThongTin.checked) {
            localStorage.setItem('thongTinLienHeCalmPage', JSON.stringify({
                ten: tenGui,
                email: emailGui
            }));
        } else {
            localStorage.removeItem('thongTinLienHeCalmPage');
        }

        alert(`Cảm ơn ${tenGui || 'bạn'}! CalmPage đã ghi nhận ý kiến của bạn và sẽ phản hồi sớm nhất.`);

        // Xóa nội dung vừa nhập (nếu khách có tick lưu thông tin thì giữ lại tên & email)
        if (hopLuuThongTin && hopLuuThongTin.checked) {
            if (oNoiDung) oNoiDung.value = '';
        } else {
            formLienHe.reset();
        }
    });
}

tenhienthi.addEventListener('click', function (e) {
  e.stopPropagation();
  tenhienthi.closest('.hop-tai-khoan').classList.toggle('mo');
});
document.addEventListener('click', function () {
  const hop = document.querySelector('.hop-tai-khoan');
  if (hop) hop.classList.remove('mo');
});

//nut cuon len dau trang
document.addEventListener("DOMContentLoaded", function () {
    const nutLenDau = document.createElement("button");
    nutLenDau.id = "nut-len-dau-trang";
    nutLenDau.type = "button";
    nutLenDau.title = "Lên đầu trang";
    nutLenDau.innerHTML = "↑";
    document.body.appendChild(nutLenDau);

    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            nutLenDau.classList.add("hien-nut");
        } else {
            nutLenDau.classList.remove("hien-nut");
        }
    });

    nutLenDau.onclick = function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
});