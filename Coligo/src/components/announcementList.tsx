import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export interface Announcement {
  _id: string;
  sender: string;
  subject: string;
  content: string;
  createdAt: string;
}

interface AnnouncementsProps {
  title?: string;
  limit?: number;
  data?: Announcement[];
  showToggle?: boolean;
}

const Announcements: React.FC<AnnouncementsProps> = ({
  title = 'Announcements',
  limit,
  data,
  showToggle = false,
}) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>(data || []);
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const {t} = useTranslation();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (data) return;

    const fetchAnnouncements = async () => {
      try {
        const res = await axios.get<Announcement[]>('http://localhost:3001/api/announcements');
        setAnnouncements(res.data);
      } catch (err) {
        setError('Failed to load announcements.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [data]);

  const visibleAnnouncements =
    showToggle && !showAll && limit
      ? announcements.slice(0, limit)
      : announcements;

  return (
    <Box sx={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: 'white' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5" fontWeight="bold">
          {title}
        </Typography>

        {showToggle && limit && announcements.length > limit && (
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
              py: 0.2,
            }}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? t('showLess') : t('all')}
          </Typography>
        )}
      </Stack>

      {loading && <Typography>{t('loading')}...</Typography>}
      {error && <Typography color="error">{error}</Typography>}
      {!loading && visibleAnnouncements.length === 0 && (
        <Typography>{t('noAnnouncements')}</Typography>
      )}

      <Stack spacing={2}>
        {visibleAnnouncements.map((a) => (
          <Box
            key={a._id}
            sx={{ p: 2, border: '1px solid #eee', borderRadius: 2 }}
          >
            <Typography variant="subtitle1" fontWeight="bold">
              {a.sender} - <small>{a.subject}</small>
            </Typography>
            <Typography sx={{ my: 1 }}>{a.content}</Typography>
            <Typography variant="caption" color="text.secondary">
              {new Date(a.createdAt).toLocaleString(i18n.language, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

export default Announcements;
