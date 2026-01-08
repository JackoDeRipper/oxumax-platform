import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./QuestionPageBase.css";


const AUTO_ADVANCE_MS = 800;

const QuestionPageBase = ({ questions }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showList, setShowList] = useState(false);
  const [results, setResults] = useState({});
  const [score, setScore] = useState({ correct: 0, wrong: 0 });
  const [blinking, setBlinking] = useState(null);
  const [openValue, setOpenValue] = useState("");

  const navigate = useNavigate();
  const current = questions[currentIndex];

  // --- helpers ---
  const isOneWordOpen = (q) => {
    if (!q?.openQuestion) return false;
    const candidate =
      (q.correctAnswer && q.correctAnswer.trim()) ||
      (q.correctOption && q.correctOption.trim()) ||
      "";
    return candidate && candidate.split(/\s+/).length === 1;
  };

  const isDisplayable = (q) => {
    if (!q) return false;
    if (!q.openQuestion) return true;
    return isOneWordOpen(q);
  };

  const firstValidIndex = useMemo(() => {
    return questions.findIndex(isDisplayable);
  }, [questions]);

  const lastValidIndex = useMemo(() => {
    for (let i = questions.length - 1; i >= 0; i--) {
      if (isDisplayable(questions[i])) return i;
    }
    return -1;
  }, [questions]);

  const totalValidCount = useMemo(
    () => questions.filter(isDisplayable).length,
    [questions]
  );

  const nextValidFrom = (i) => {
    for (let k = i + 1; k < questions.length; k++)
      if (isDisplayable(questions[k])) return k;
    return i;
  };

  const prevValidFrom = (i) => {
    for (let k = i - 1; k >= 0; k--)
      if (isDisplayable(questions[k])) return k;
    return i;
  };

  useEffect(() => {
    if (!isDisplayable(current)) {
      const next = nextValidFrom(currentIndex - 1 >= 0 ? currentIndex - 1 : -1);
      setCurrentIndex(next);
    }
    // eslint-disable-next-line
  }, [currentIndex]);

  if (!questions || questions.length === 0 || firstValidIndex === -1) {
    return <div className="question-page">Sual yoxdur</div>;
  }

  // --- handlers ---
  const handleMCQClick = (optionKey) => {
    if (results[currentIndex]) return;
    const isCorrect = optionKey === current.correctOption;
    setBlinking(isCorrect ? "green" : "red");

    setResults((prev) => ({
      ...prev,
      [currentIndex]: { type: "mcq", selectedOption: optionKey, correct: isCorrect },
    }));
    setScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      wrong: s.wrong + (!isCorrect ? 1 : 0),
    }));

    setTimeout(() => {
      setBlinking(null);

      const answeredAfter = Object.keys(results).length + 1;
      if (answeredAfter >= totalValidCount) {
        navigate("/result", {
          state: {
            correct: score.correct + (isCorrect ? 1 : 0),
            wrong: score.wrong + (!isCorrect ? 1 : 0),
            total: totalValidCount,
          },
        });
        return;
      }

      const nxt = nextValidFrom(currentIndex);
      if (nxt !== currentIndex) {
        setCurrentIndex(nxt);
        setShowList(false);
      }
    }, AUTO_ADVANCE_MS);
  };

  const expectedOpenAnswer = (q) => {
    const raw =
      (q.correctAnswer && q.correctAnswer.trim()) ||
      (q.correctOption && q.correctOption.trim()) ||
      "";
    return raw.toLowerCase();
  };

  const handleOpenSubmit = (e) => {
    e.preventDefault();
    if (results[currentIndex]) return;

    const user = (openValue || "").trim().toLowerCase();
    const exp = expectedOpenAnswer(current);
    const isCorrect = user === exp;

    setBlinking(isCorrect ? "green" : "red");
    setResults((prev) => ({
      ...prev,
      [currentIndex]: { type: "open", userValue: user, correct: isCorrect },
    }));
    setScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      wrong: s.wrong + (!isCorrect ? 1 : 0),
    }));

    setTimeout(() => {
      setBlinking(null);
      setOpenValue("");

      const answeredAfter = Object.keys(results).length + 1;
      if (answeredAfter >= totalValidCount) {
        navigate("/result", {
          state: {
            correct: score.correct + (isCorrect ? 1 : 0),
            wrong: score.wrong + (!isCorrect ? 1 : 0),
            total: totalValidCount,
          },
        });
        return;
      }

      const nxt = nextValidFrom(currentIndex);
      if (nxt !== currentIndex) {
        setCurrentIndex(nxt);
        setShowList(false);
      }
    }, AUTO_ADVANCE_MS);
  };

  const goToIndex = (i) => {
    let target = i;
    if (!isDisplayable(questions[target])) {
      target = nextValidFrom(target - 1);
    }
    setCurrentIndex(target);
    setBlinking(null);
    setOpenValue("");
    setShowList(false);
  };

  // --- render ---
  const answered = results[currentIndex];
  const disabledNow = !!answered || !!blinking;

  const optionKeys = ["A", "B", "C", "D", "E"].filter(
    (k) => current[`option${k}`]
  );

  const answerButtons = optionKeys.map((key) => {
    const text = current[`option${key}`];
    let className = "answer-button";

    if (answered?.type === "mcq" && answered.selectedOption === key) {
      className += answered.correct ? " chosen-green" : " chosen-red";
    }

    if (
      blinking &&
      results[currentIndex]?.type === "mcq" &&
      results[currentIndex]?.selectedOption === key
    ) {
      className += blinking === "green" ? " blinking-green" : " blinking-red";
    }

    return (
      <button
        key={key}
        className={className}
        disabled={disabledNow}
        onClick={() => handleMCQClick(key)}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  });

  return (
    <div className="question-page">
      <div className="score-counter">
        <span className="correct">✔ {score.correct}</span>
        <span className="wrong">✘ {score.wrong}</span>
      </div>

      <div
        className="question-box"
        dangerouslySetInnerHTML={{ __html: current.question }}
      />

      {current.openQuestion ? (
        isOneWordOpen(current) ? (
          <form className="open-question-form" onSubmit={handleOpenSubmit}>
            <input
              className={`answer-input ${
                blinking ? (blinking === "green" ? "blinking-green" : "blinking-red") : ""
              }`}
              type="text"
              value={openValue}
              onChange={(e) => setOpenValue(e.target.value)}
              placeholder="Cavabı yaz..."
              disabled={!!answered || !!blinking}
              required
            />
            <button className="submit-btn" type="submit" disabled={disabledNow}>
              Yoxla
            </button>
          </form>
        ) : (
          <p className="skipped">❌ Bu sual çox uzundur, keçildi.</p>
        )
      ) : (
        <div className="answers-container">{answerButtons}</div>
      )}

      {/* Bottom Nav */}
      <div className="bottom-nav">
        <button onClick={() => goToIndex(firstValidIndex)} disabled={currentIndex === firstValidIndex} value={"◀"}>
          
        </button>
        <button onClick={() => goToIndex(prevValidFrom(currentIndex))}>◀</button>
        <button onClick={() => setShowList((s) => !s)}> Suallar</button>
        <button onClick={() => goToIndex(nextValidFrom(currentIndex))}>▶</button>
        <button onClick={() => goToIndex(lastValidIndex)} disabled={currentIndex === lastValidIndex} value={"▶"}>
          
        </button>
      </div>

      <div className={`question-list ${showList ? "show" : ""}`}>
        {questions.map((q, idx) => {
          if (!isDisplayable(q)) return null;

          const r = results[idx];
          const statusClass = r ? (r.correct ? "answered-correct" : "answered-wrong") : "unanswered";

          return (
            <button
              key={idx}
              className={`list-button ${statusClass} ${idx === currentIndex ? "active" : ""}`}
              onClick={() => goToIndex(idx)}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuestionPageBase;
