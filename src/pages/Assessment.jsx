import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Brain, ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AssessmentQuestion from "../components/assessment/AssessmentQuestion";

export default function Assessment() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadAssessment();
  }, []);

  const loadAssessment = () => {
    try {
      const userData = JSON.parse(localStorage.getItem("onboarding"));
      setUser(userData);

      // ✅ Dummy questions (replace LLM)
      const dummyQuestions = [
        { id: 1, question: "How are you feeling today?", type: "text" },
        { id: 2, question: "How stressed do you feel?", type: "scale" },
        { id: 3, question: "How well did you sleep recently?", type: "scale" },
        { id: 4, question: "Do you feel supported by others?", type: "scale" },
        { id: 5, question: "What’s been on your mind lately?", type: "text" }
      ];

      setQuestions(dummyQuestions);
      setResponses(new Array(dummyQuestions.length).fill(null));
    } catch (error) {
      console.error("Error loading assessment:", error);
    }

    setLoading(false);
  };

  const handleAnswer = (answer) => {
    const newResponses = [...responses];
    newResponses[currentQuestion] = answer;
    setResponses(newResponses);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      analyzeResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const analyzeResults = () => {
    setAnalyzing(true);

    try {
      const questionAnswerPairs = questions.map((q, i) => ({
        question: q.question,
        answer: responses[i]
      }));

      // ✅ Dummy result instead of API
      const result = {
        mental_health_state: {
          primary_state: "stress",
          severity: "moderate",
          secondary_states: ["anxiety"]
        },
        empathetic_feedback:
          "You're doing your best, and it's completely okay to feel overwhelmed sometimes. Take things one step at a time and prioritize your well-being."
      };

      // ✅ Save locally
      localStorage.setItem("assessment", JSON.stringify({
        responses: questionAnswerPairs,
        result,
        date: new Date().toISOString()
      }));

      navigate(createPageUrl("Dashboard"));
    } catch (error) {
      console.error("Error analyzing assessment:", error);
    }

    setAnalyzing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin" />
        <p className="ml-3">Preparing assessment...</p>
      </div>
    );
  }

  if (analyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-6 text-center">
          <Brain className="w-10 h-10 mx-auto mb-4 animate-pulse" />
          <p>Analyzing your responses...</p>
        </Card>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  // const canProceed = responses[currentQuestion] !== null;/
  const canProceed = true;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-2xl font-bold mb-4">
          Question {currentQuestion + 1} / {questions.length}
        </h1>

        <Progress value={progress} className="mb-6" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AssessmentQuestion
              question={questions[currentQuestion]}
              answer={responses[currentQuestion]}
              onAnswer={handleAnswer}
            />
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-6">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!canProceed}
          >
            {isLastQuestion ? "Finish" : "Next"}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

      </div>
    </div>
  );
}