/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Send, 
  GraduationCap,
  Trophy,
  ChevronRight
} from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  answer: number;
}

const QUESTIONS: Question[] = [
  {
    question: "Câu 1. Biểu thức tính chỉ số BMI của cơ thể trả lại kiểu dữ liệu nào?",
    options: [
      "A. Kiểu số",
      "B. Kiểu xâu kí tự",
      "C. Kiểu lôgic",
      "D. Không xác định"
    ],
    answer: 0
  },
  {
    question: "Câu 2. Hãy xác định kiểu dữ liệu kết quả của mỗi phép toán sau: a) 15 > 2; b) 10 + 5; c) 2 / 5; d) 'Học ' + 'tốt'",
    options: [
      "A. Kiểu logic a)",
      "B. Kiểu số b), c)",
      "C. Kiểu xâu kí tự d)",
      "D. Cả A, B, C đều đúng"
    ],
    answer: 3
  },
  {
    question: "Câu 3. Để quản lý hồ sơ học sinh, cần lưu trữ các thông tin: Họ tên, Chiều cao, Đã nộp hồ sơ chưa. Hãy xác định kiểu dữ liệu phù hợp cho các thông tin này.",
    options: [
      "A. Kiểu xâu kí tự (Họ tên), Kiểu số (Chiều cao), Kiểu lôgic (Đã nộp hồ sơ)",
      "B. Kiểu số, kiểu xâu kí tự, kiểu logic",
      "C. Kiểu logic, kiểu số, kiểu xâu",
      "D. Tất cả đều sai"
    ],
    answer: 0
  },
  {
    question: "Câu 4. Công thức tính quãng đường di chuyển được s = v × t cần dùng các biến nào?",
    options: [
      "A. v và t",
      "B. s và t",
      "C. s và v",
      "D. s, v, t"
    ],
    answer: 3
  },
  {
    question: "Câu 5. Thuật toán tính diện tích tam giác S = 1/2 * (cạnh đáy * chiều cao) có các đầu vào là gì?",
    options: [
      "A. Diện tích tam giác",
      "B. Chiều cao",
      "C. Chiều cao và cạnh đáy",
      "D. Cạnh đáy"
    ],
    answer: 2
  },
  {
    question: "Câu 6. Trong biểu thức S = 1/2 * (a * h), xác định hằng số và biến.",
    options: [
      "A. Hằng số là 1/2, biến là S, a, h",
      "B. Hằng số là 1/2, biến là a và h",
      "C. Hằng số là 1/2 * a, biến là h",
      "D. Chỉ có biến, không có hằng số"
    ],
    answer: 1
  },
  {
    question: "Câu 7. Trong Scratch, để tạo một biến mới ta chọn nhóm lệnh nào?",
    options: [
      "A. Các biến số (Variables)",
      "B. Các phép toán (Operators)",
      "C. Cảm biến (Sensing)",
      "D. Điều khiển (Control)"
    ],
    answer: 0
  },
  {
    question: "Câu 8. Giả sử biến 'Điểm' đang có giá trị là 0. Nếu thực hiện lệnh 'thay đổi Điểm một lượng 1' trong 4 lần, giá trị cuối cùng là?",
    options: [
      "A. 1",
      "B. 4",
      "C. 0",
      "D. 5"
    ],
    answer: 1
  },
  {
    question: "Câu 9. Trong thuật toán giải quyết một vấn đề, thành phần nào có giá trị không đổi trong suốt quá trình thực hiện?",
    options: [
      "A. Biến",
      "B. Hằng số",
      "C. Biểu thức",
      "D. Lệnh gán"
    ],
    answer: 1
  },
  {
    question: "Câu 15. Quan sát Hình 14.1 và cho biết vòng lặp trong chương trình lặp lại các khối lệnh bên trong bao nhiêu lần?",
    options: [
      "A. 10",
      "B. 12",
      "C. 9",
      "D. 8"
    ],
    answer: 0
  },
  {
    question: "Câu 16. Quan sát Hình 14.2 và cho biết giá trị của biến đếm khi đoạn lệnh này thực thi xong là bao nhiêu?",
    options: [
      "A. 1",
      "B. 2",
      "C. 8",
      "D. 16"
    ],
    answer: 3
  },
  {
    question: "Câu 17. Quan sát Hình 14.3 và cho biết giá trị của biến đếm khi đoạn lệnh này thực thi xong là bao nhiêu?",
    options: [
      "A. 5",
      "B. 10",
      "C. 15",
      "D. 20"
    ],
    answer: 1
  },
  {
    question: "Câu 18. Quan sát Hình 14.4 và cho biết giá trị của biến đếm khi đoạn lệnh này thực thi xong là bao nhiêu?",
    options: [
      "A. 11",
      "B. 12",
      "C. 15",
      "D. 10"
    ],
    answer: 0
  },
  {
    question: "Câu 19. Hãy mô tả đặc điểm của những giá trị hiển thị khi thực hiện đoạn lệnh trong Hình 14.5.",
    options: [
      "A. 5",
      "B. 10",
      "C. 15",
      "D. 20"
    ],
    answer: 1
  },
  {
    question: "Câu 20: Để chạy chương trình và xem kết quả, ta nháy chuột vào nút nào?",
    options: [
      "A. Cờ xanh",
      "B. Điều khiển",
      "C. Đợi 1 giây",
      "D. Bút vẽ"
    ],
    answer: 0
  },
  {
    question: "Câu 21. Chương trình Scratch nào thực hiện thuật toán lặp với số lần biết trước chuẩn theo SGK?",
    options: [
      "A. Chương trình sử dụng khối lệnh 'Lặp lại ...' (Repeat)",
      "B. Chương trình sử dụng khối lệnh 'Nếu ... thì ...'",
      "C. Chương trình sử dụng khối lệnh 'Đợi ... giây'",
      "D. Chương trình sử dụng khối lệnh 'Khi bấm vào cờ xanh'"
    ],
    answer: 0
  },
  {
    question: "Câu 26. Ba kiểu dữ liệu phổ biến trong ngôn ngữ lập trình trực quan là:",
    options: [
      "A. kiểu số nguyên, kiểu kí tự, kiểu lôgic",
      "B. kiểu số thập phân, kiểu xâu kí tự, kiểu lôgic",
      "C. kiểu số, kiểu xâu kí tự, kiểu lôgic",
      "D. kiểu số, kiểu kí tự, kiểu lôgic"
    ],
    answer: 2
  },
  {
    question: "Câu 27: Trong các ngôn ngữ lập trình, dữ liệu được phân loại thành những kiểu khác nhau để làm gì?",
    options: [
      "A. Để lưu trữ dữ liệu dễ dàng hơn",
      "B. Để áp dụng những phép toán phù hợp cho từng loại dữ liệu",
      "C. Để lưu trữ và áp dụng những phép toán không phù hợp",
      "D. Để lưu trữ và áp dụng những phép toán phù hợp"
    ],
    answer: 3
  },
  {
    question: "Câu 28: Mỗi kiểu dữ liệu bao gồm những thành phần nào?",
    options: [
      "A. Một tập hợp các giá trị",
      "B. Một số phép toán trên những giá trị đó",
      "C. Cả hai đáp án A và B đều đúng",
      "D. Cả hai đáp án A và B đều sai"
    ],
    answer: 2
  },
  {
    question: "Câu 29. Điền cụm từ: 'Biểu thức là sự kết hợp của ... và các hàm để trả lại giá trị thuộc một kiểu dữ liệu nhất định'",
    options: [
      "A. biến, dấu ngoặc, phép toán",
      "B. biến, hằng, phép toán",
      "C. biến, hằng, dấu ngoặc",
      "D. biến, hằng, dấu ngoặc, phép toán"
    ],
    answer: 3
  },
  {
    question: "Câu 30. Khái niệm: '... được dùng để lưu trữ giá trị có thể thay đổi trong quá trình thực hiện chương trình' là gì?",
    options: [
      "A. Biểu thức",
      "B. Hằng",
      "C. Các hàm",
      "D. Biến"
    ],
    answer: 3
  },
  {
    question: "Câu 31. Khái niệm: '... là giá trị không đổi trong quá trình thực hiện chương trình' là của đối tượng nào?",
    options: [
      "A. Hằng",
      "B. Biểu thức",
      "C. Biến",
      "D. Các hàm"
    ],
    answer: 0
  },
  {
    question: "Câu 32. Giá trị '2010' thuộc kiểu dữ liệu nào?",
    options: [
      "A. Số nguyên",
      "B. Số thập phân",
      "C. Xâu kí tự",
      "D. Lôgic"
    ],
    answer: 0
  },
  {
    question: "Câu 33. Giá trị '7.158776' thuộc kiểu dữ liệu nào?",
    options: [
      "A. Số nguyên",
      "B. Xâu kí tự",
      "C. Lôgic",
      "D. Số thập phân"
    ],
    answer: 3
  },
  {
    question: "Câu 34. Giá trị 'Lớp 8A' thuộc kiểu dữ liệu nào?",
    options: [
      "A. Số",
      "B. Xâu kí tự",
      "C. Kí tự",
      "D. Lôgic"
    ],
    answer: 1
  },
  {
    question: "Câu 35. Giá trị 'false' thuộc kiểu dữ liệu nào?",
    options: [
      "A. Lôgic",
      "B. Số",
      "C. Kí tự",
      "D. Xâu kí tự"
    ],
    answer: 0
  },
  {
    question: "Câu 36. Biểu thức tính chỉ số BMI của cơ thể trả lại giá trị thuộc kiểu dữ liệu nào?",
    options: [
      "A. Kiểu số",
      "B. Kiểu lôgic",
      "C. Kiểu xâu kí tự",
      "D. Không xác định"
    ],
    answer: 0
  },
  {
    question: "Câu 37. Khi tính quãng đường s = v x t cần sử dụng các biến nào tối ưu nhất?",
    options: [
      "A. Sử dụng hai biến v và t",
      "B. Sử dụng hai biến s và t",
      "C. Sử dụng hai biến s và v",
      "D. Sử dụng ba biến s, v và t"
    ],
    answer: 3
  },
  {
    question: "Câu 38. Chọn khối lệnh thực hiện chương trình tính diện tích tam giác đúng nhất:",
    options: [
      "A. Khối lệnh gán S = (a * h) / 2",
      "B. Khối lệnh gán S = a + h",
      "C. Khối lệnh gán S = a * h",
      "D. Khối lệnh gán S = (a + h) / 2"
    ],
    answer: 0
  },
  {
    question: "Câu 39. Bấm phím trắng 4 lần, sau đó bấm phím Enter. Giá trị cuối cùng của biến Điểm (ban đầu = 0) là bao nhiêu?",
    options: [
      "A. 5",
      "B. 4",
      "C. 3",
      "D. 2"
    ],
    answer: 1
  },
  {
    question: "Câu 40. Để giải phương trình ax + b = 0, trình tự ghép các khối lệnh nhập và tính toán là:",
    options: [
      "A. 1 – d, 2 – c, 3 – a, 4 – b",
      "B. 1 – b, 2 – c, 3 – d, 4 – a",
      "C. 1 – b, 2 – d, 3 – c, 4 – a",
      "D. 1 – c, 2 – a, 3 – b, 4 – d"
    ],
    answer: 0
  },
  {
    question: "Câu 41. Giá trị của biến đếm khi đoạn lệnh (lặp 8 lần, tăng 2 đơn vị mỗi lần) thực thi xong là:",
    options: [
      "A. 12",
      "B. 14",
      "C. 16",
      "D. 18"
    ],
    answer: 2
  },
  {
    question: "Câu 42. Vòng lặp trong chương trình (vẽ đa giác đều 10 cạnh) lặp lại khối lệnh bên trong bao nhiêu lần?",
    options: [
      "A. 8",
      "B. 11",
      "C. 9",
      "D. 10"
    ],
    answer: 3
  },
  {
    question: "Câu 43: Trong Scratch, nếu một biểu thức điều kiện bị sai logic, lỗi thường xảy ra ở đâu?",
    options: [
      "A. Câu lệnh hiển thị",
      "B. Biểu thức điều kiện",
      "C. Cả hai đáp án A và B",
      "D. Không có lỗi"
    ],
    answer: 1
  }
];

export default function App() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Handle scroll to show/hide back to top button
  if (typeof window !== 'undefined') {
    window.onscroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
  }

  const handleSelect = (qIndex: number, oIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({ ...prev, [qIndex]: oIndex }));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    let currentScore = 0;
    QUESTIONS.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.answer) {
        currentScore++;
      }
    });
    setScore(currentScore);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setScore(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getOptionStatus = (qIndex: number, oIndex: number) => {
    if (!isSubmitted) {
      return selectedAnswers[qIndex] === oIndex ? 'selected' : '';
    }
    const q = QUESTIONS[qIndex];
    if (oIndex === q.answer) return 'correct';
    if (selectedAnswers[qIndex] === oIndex) return 'wrong';
    return '';
  };

  const progress = (Object.keys(selectedAnswers).length / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/10 text-brand text-sm font-medium mb-4"
          >
            <GraduationCap className="w-4 h-4" />
            <span>Tin Học Lớp 8 • Chủ đề 4</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl"
          >
            Bài Tập Trắc Nghiệm
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-lg text-slate-600"
          >
            Kiểm tra kiến thức về biến, hằng và kiểu dữ liệu trong lập trình.
          </motion.p>
        </header>

        {/* Floating Progress Bar */}
        {!isSubmitted && (
          <div className="sticky top-4 z-50 mb-8 px-4">
            <div className="bg-white/80 backdrop-blur-md border border-slate-200 p-3 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between mb-2 text-xs font-mono uppercase tracking-wider text-slate-500">
                <span>Tiến độ hoàn thành</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-brand"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Results Banner */}
        <AnimatePresence>
          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="mb-8 p-8 flex flex-col items-center justify-center text-center technical-card border-brand/20 bg-brand-light"
            >
              <div className="w-16 h-16 bg-brand text-white rounded-full flex items-center justify-center mb-4 shadow-lg shadow-brand/20">
                <Trophy className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Kết quả của bạn</h2>
              <p className="text-4xl font-black text-brand mt-2">
                {score} <span className="text-2xl text-slate-400 font-medium">/ {QUESTIONS.length}</span>
              </p>
              <p className="mt-4 text-slate-600 max-w-sm">
                {score === QUESTIONS.length 
                  ? "Tuyệt vời! Bạn đã nắm vững toàn bộ kiến thức của chương này."
                  : score >= QUESTIONS.length / 2 
                  ? "Khá tốt! Bạn đã hiểu hầu hết các khái niệm cơ bản."
                  : "Cố gắng lên! Bạn nên xem lại các bài học về biến và kiểu dữ liệu."}
              </p>
              <button 
                onClick={handleRestart}
                className="mt-6 flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-xl font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại bài thi
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Questions List */}
        <div className="space-y-6">
          {QUESTIONS.map((q, qIdx) => (
            <motion.div 
              key={qIdx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: qIdx * 0.05 }}
              className={`technical-card p-6 sm:p-8 transition-all duration-300 ${
                isSubmitted ? (selectedAnswers[qIdx] === q.answer ? 'border-success/30' : 'border-error/30') : ''
              }`}
            >
              <div className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center font-mono text-sm font-bold text-slate-500">
                  {qIdx + 1}
                </span>
                <div className="flex-grow">
                  <h3 className="text-xl font-semibold text-slate-900 leading-snug">
                    {q.question}
                  </h3>
                  
                  <div className="mt-6 grid gap-3">
                    {q.options.map((option, oIdx) => {
                      const status = getOptionStatus(qIdx, oIdx);
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleSelect(qIdx, oIdx)}
                          className={`option-button group flex items-center justify-between ${
                            status === 'selected' ? 'selected' : 
                            status === 'correct' ? 'correct' : 
                            status === 'wrong' ? 'wrong' : ''
                          }`}
                          disabled={isSubmitted}
                        >
                          <span className="flex items-center gap-3">
                            <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-colors ${
                              status === 'selected' ? 'bg-brand border-brand text-white' : 
                              status === 'correct' ? 'bg-success border-success text-white' : 
                              status === 'wrong' ? 'bg-error border-error text-white' : 
                              'border-slate-300 text-slate-400 group-hover:border-brand/40'
                            }`}>
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className={`font-medium ${
                              status === 'selected' ? 'text-brand' : 
                              status === 'correct' ? 'text-emerald-700' : 
                              status === 'wrong' ? 'text-rose-700' : 
                              'text-slate-600'
                            }`}>
                              {option.split('. ')[1] || option}
                            </span>
                          </span>
                          
                          {isSubmitted && oIdx === q.answer && (
                            <CheckCircle2 className="w-5 h-5 text-success" />
                          )}
                          {isSubmitted && selectedAnswers[qIdx] === oIdx && oIdx !== q.answer && (
                            <XCircle className="w-5 h-5 text-error" />
                          )}
                          {!isSubmitted && (
                            <ChevronRight className={`w-4 h-4 transition-all ${
                              selectedAnswers[qIdx] === oIdx ? 'opacity-100 translate-x-0 text-brand' : 'opacity-0 -translate-x-2'
                            }`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Actions */}
        {!isSubmitted && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 text-center"
          >
            <button
              onClick={handleSubmit}
              disabled={Object.keys(selectedAnswers).length < QUESTIONS.length}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-brand text-white rounded-2xl font-bold text-lg shadow-xl shadow-brand/20 hover:bg-brand/90 transition-all disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed active:scale-95"
            >
              <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Nộp bài thi ngay
            </button>
            <p className="mt-4 text-sm text-slate-400 font-medium">
              {Object.keys(selectedAnswers).length < QUESTIONS.length 
                ? `Bạn còn ${QUESTIONS.length - Object.keys(selectedAnswers).length} câu chưa trả lời`
                : "Tất cả câu hỏi đã được hoàn thành. Sẵn sàng nộp bài!"}
            </p>
          </motion.div>
        )}

        <footer className="mt-20 py-8 border-t border-slate-200 text-center text-slate-400 text-sm">
          <div className="flex items-center justify-center gap-2 mb-2">
            <BookOpen className="w-4 h-4" />
            <span className="font-semibold uppercase tracking-wider">Học tập & Sáng tạo</span>
          </div>
          <p>© 2024 • Tin Học 8 • Hệ thống ôn tập kiến thức</p>
        </footer>

        {/* Back to Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 w-12 h-12 bg-brand text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-brand/90 transition-all z-[100] active:scale-90"
            >
              <RotateCcw className="w-6 h-6 rotate-180" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

