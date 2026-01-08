import React from "react";
import QuestionPageBase from "../MainQuestionPage/QuestionPageBase";
import HistoryQuestions from "../../data/HistoryQuestions"; 

const HistoryQuestionPage = () => {
  return <QuestionPageBase questions={HistoryQuestions} />;
};

export default HistoryQuestionPage;
