import React, { useState } from 'react';
import { Box, Button, Typography, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import i18n from '../utils/i18n';

export interface Quiz {
  _id: string;
  title: string;
  course: string;
  topic: string;
  dueDate: string;
}

interface QuizListProps {
  quizzes: Quiz[];
  limit?: number;
  title?: string;
  onViewQuiz?: (quiz: Quiz) => void;
  showToggle?: boolean; // optional toggle for 'All' / 'Show Less'
}

const QuizList: React.FC<QuizListProps> = ({
  quizzes,
  limit = quizzes.length,
  title = "Quizzes",
  onViewQuiz,
  showToggle = false
}) => {
  const [showAll, setShowAll] = useState(false);
  const {t} = useTranslation();

  const visibleQuizzes = showToggle && !showAll ? quizzes.slice(0, limit) : quizzes;

  return (
    <Box sx={{padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' ,backgroundColor: 'white'}} >
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2} >
        <Typography variant="h5" fontWeight="bold">
          {title}
        </Typography>

        {showToggle && quizzes.length > limit && (
          <Typography
            component="span"
            sx={{
              fontSize: '0.8rem',
              fontWeight: 'bold',
              color: '#1976d2',
              cursor: 'pointer',
              border: '1px solid #1976d2',
              borderRadius: '8px',
              px: 1,
              py: 0.2
            }}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? t('showLess') : t('all')}
          </Typography>
        )}
      </Stack>

      <Stack spacing={3}>
        {visibleQuizzes.map((quiz) => (
          <Box key={quiz._id} sx={{ p: 2, border: '1px solid #eee', borderRadius: 2 }}>
            <Typography variant="h6">
              {quiz.title} 
            </Typography>
            <Typography>{t('course')}: {quiz.course}</Typography>
            <Typography>{t('topic')}: {quiz.topic}</Typography>
            <Typography>{t('due')}: {new Date(quiz.dueDate).toLocaleDateString(i18n.language, {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  numberingSystem: i18n.language.startsWith('ar') ? 'arab' : 'latn'
})}</Typography>
            <Button
              variant="contained"
              sx={{ mt: 1 }}
              onClick={() => onViewQuiz?.(quiz)}
            >
              {t('viewQuiz')}
            </Button>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default QuizList;
