import Announcements from "./announcementList";
import Cover from "./cover";
import QuizList from "./quizList";
import { useEffect, useState } from "react";
import type { Quiz } from "./quizList";
import axios from "axios";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    axios.get<Quiz[]>("http://localhost:3001/api/quizzes").then((res) => {
      setQuizzes(res.data);
    });
  }, []);

  return (
    <>
      <style>
        {`
          .dashboard-container {
            display: flex;
            flex-direction: column;
            gap: 24px;
            padding: 24px;
          }

          .dashboard-content {
            display: flex;
            gap: 24px;
            align-items: flex-start;
            flex-wrap: wrap;
          }

          .announcements-section {
            flex: 3;
            min-width: 250px;
          }

          .quizzes-section {
            flex: 1;
            min-width: 250px;
          }

          @media (max-width: 768px) {
            .dashboard-content {
              flex-direction: column;
            }

            .announcements-section,
            .quizzes-section {
              width: 100%;
            }
          }
        `}
      </style>

      <div className="dashboard-container">
        <div>
          <Cover />
        </div>

        <div className="dashboard-content">
          <div className="announcements-section">
            <Announcements
                limit={2}
                showToggle={true}
                title="Announcements"
                />
          </div>

          <div className="quizzes-section">
            <QuizList
              quizzes={quizzes}
              limit={2}
              showToggle
              title="What's Due"
              onViewQuiz={(quiz) => alert(`Viewing ${quiz.title}`)}
            />
          </div>
        </div>
      </div>
    </>
  );
}
