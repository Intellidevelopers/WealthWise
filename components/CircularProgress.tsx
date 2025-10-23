// import React, { useEffect, useState } from 'react';
// import { View, Text, ActivityIndicator } from 'react-native';
// import Svg, { Circle } from 'react-native-svg';
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { colors } from './colors';

// interface Props {
//   size?: number;
//   strokeWidth?: number;
// }

// const CircularProgress = ({ size = 100, strokeWidth = 12 }: Props) => {
//   const [progress, setProgress] = useState<number>(0);
//   const [label, setLabel] = useState<string>('0h 0m');
//   const [loading, setLoading] = useState<boolean>(true);

//   const radius = (size - strokeWidth) / 2;
//   const circumference = 2 * Math.PI * radius;
//   const strokeDashoffset = circumference * (1 - progress);

//   const API_BASE_URL = 'http://localhost:5000/api'; // change to your API base URL

//   useEffect(() => {
//     const fetchUserProgress = async () => {
//       try {
//         setLoading(true);
//         const userData = await AsyncStorage.getItem('user');
//         if (!userData) return;
//         const user = JSON.parse(userData);

//         const res = await axios.get(`${API_BASE_URL}/progress/overall/${user._id}`);
//         const data = res.data;

//         const overallProgress = data.overallProgress || 0;
//         setProgress(overallProgress);

//         const totalMinutes = data.totalMinutesWatched || 0;
//         const hours = Math.floor(totalMinutes / 60);
//         const minutes = totalMinutes % 60;
//         setLabel(`${hours}h ${minutes}m`);
//       } catch (error: unknown) {
//         if (axios.isAxiosError(error)) {
//           console.error('Error fetching user progress:', error.response?.data || error.message);
//         } else if (error instanceof Error) {
//           console.error('Error fetching user progress:', error.message);
//         } else {
//           console.error('Unknown error fetching user progress:', error);
//         }
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserProgress();
//   }, []);

//   if (loading) {
//     return (
//       <View style={{ width: size, height: size }} className="justify-center items-center">
//         <ActivityIndicator color={colors.primary} />
//       </View>
//     );
//   }

//   return (
//     <View style={{ width: size, height: size }} className="justify-center items-center">
//       <Svg width={size} height={size}>
//         <Circle
//           stroke="#E5E7EB"
//           fill="none"
//           cx={size / 2}
//           cy={size / 2}
//           r={radius}
//           strokeWidth={strokeWidth}
//         />
//         <Circle
//           stroke={colors.primary}
//           fill="none"
//           cx={size / 2}
//           cy={size / 2}
//           r={radius}
//           strokeWidth={strokeWidth}
//           strokeDasharray={circumference}
//           strokeDashoffset={strokeDashoffset}
//           strokeLinecap="round"
//           rotation={-90}
//           originX={size / 2}
//           originY={size / 2}
//         />
//       </Svg>

//       <View className="absolute items-center">
//         <Text className="text-lg text-gray-800 font-semibold">
//           {Math.round(progress * 100)}%
//         </Text>
//         <Text className="text-xs text-gray-500">{label}</Text>
//       </View>
//     </View>
//   );
// };

// export default CircularProgress;
