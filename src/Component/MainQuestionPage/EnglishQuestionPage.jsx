import React from "react";
import QuestionPageBase from "../MainQuestionPage/QuestionPageBase";
import EnglishQuestions from "../../data/EnglishExamQuestions";

const EnglishQuestionPage = () => {
  return <QuestionPageBase questions={EnglishQuestions} />;
};

export default EnglishQuestionPage;
