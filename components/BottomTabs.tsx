import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import HomeScreen from '../screens/Home/HomeScreen';
import ExploreScreen from '../screens/Home/ExploreScreen';
import MyCoursesScreen from '../screens/Home/MyCoursesScreen';
import AccountScreen from '../screens/Home/AccountScreen';
import { colors } from './colors';
import Chats from '../screens/Home/Chats';
import { useBottomTabBarBadgeStore } from '../store/tabBadge.store';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
            tabBarActiveTintColor: colors.primary,
          tabBarIcon: ({ color, size }) => {
            let iconName: React.ComponentProps<typeof Ionicons>['name'];

            switch (route.name) {
              case 'Home':
                iconName = 'home-outline';
                break;
              case 'Practice':
                iconName = 'code';
                break;
              case 'My Courses':
                iconName = 'book-outline';
                break;
                case 'Chats':
                iconName = 'chatbubble-outline';
                break;
              case 'Account':
                iconName = 'person-outline';
                break;
              default:
                iconName = 'ellipse';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Practice" component={ExploreScreen} />
        <Tab.Screen name="My Courses" component={MyCoursesScreen} />
        <Tab.Screen
          name="Chats"
          component={Chats}
          options={{
            tabBarBadge: useBottomTabBarBadgeStore((state) => {
              const count = state.badges['Messages'];
              return count > 0 ? count : undefined;
            }),
            tabBarIcon: ({ color, size }) => <Ionicons name="chatbubble-ellipses" size={size} color={color} />,
          }}
        />
        <Tab.Screen name="Account" component={AccountScreen} />
      </Tab.Navigator>
  );
};

export default BottomTabs;