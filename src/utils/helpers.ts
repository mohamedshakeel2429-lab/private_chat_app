export const generateAnonymousUser = () => {
  const randomId = Math.floor(1000 + Math.random() * 9000);
  const colors = [
    '#00F3FF', // Neon Blue
    '#BC13FE', // Neon Purple
    '#00FFFF', // Neon Cyan
    '#FF00E5', // Neon Pink
    '#FFD700', // Gold
    '#39FF14', // Neon Green
  ];
  return {
    username: `User_${randomId}`,
    avatarColor: colors[Math.floor(Math.random() * colors.length)],
  };
};

export const formatTime = (date: Date) => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};
