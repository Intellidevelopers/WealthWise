import apiClient from './client';

// 
// // src/api/message.api.js or .ts
export const fetchUnreadMessageCounts = async () => {
  const res = await apiClient.get('/api/messages/unread-counts');
  return res.data;
};
