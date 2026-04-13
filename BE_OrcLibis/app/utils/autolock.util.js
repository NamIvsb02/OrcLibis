const BorrowService = require("../services/borrow.service");
const ReaderService = require("../services/reader.service");
const MongoDB = require("../utils/mongodb.util");
const { sendOverdueEmail } = require("./mail.util");

async function autoLockOverdueReaders() {
  try {
    const borrowService = new BorrowService(MongoDB.client);
    const readerService = new ReaderService(MongoDB.client);

    const overdueList = await borrowService.findOverdue();

    if (overdueList.length === 0) {
      console.log("AutoLock: No overdue records.");
      return;
    }

    const today = new Date();

    await borrowService.Borrow.updateMany(
      {
        NgayTra: { $lt: today },
        TrangThai: "Đang mượn",
      },
      { $set: { TrangThai: "Quá hạn" } },
    );

    // 3️⃣ Lấy danh sách độc giả duy nhất
    const uniqueReaders = [...new Set(overdueList.map((r) => r.MaDocGia.toString()))];

    for (const id of uniqueReaders) {
      const reader = await readerService.findById(id);

      // ❗ nếu đã bị lock rồi thì bỏ qua (không gửi lại mail)
      if (reader?.TrangThaiThe === "locked") continue;

      // 1. Lock
      await readerService.lock(id);

      // 2. Gửi mail (nếu có email)
      if (reader?.Email) {
        await sendOverdueEmail(reader.Email, reader.HoTen);
      }
    }

    console.log(`AutoLock: ${uniqueReaders.length} reader(s) locked.`);
  } catch (error) {
    console.error("AutoLock error:", error);
  }
}

function startAutoLock() {
  autoLockOverdueReaders();

  // setInterval(() => {
  //   console.log("⏱ AutoLock running...");
  //   autoLockOverdueReaders();
  // }, 60 * 1000);
}

module.exports = startAutoLock;
