import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  TextInput,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { filterCourses, fetchCategories } from "../api/auth.api";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types";
import { colors } from "../components/colors";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'CourseDetails'>;

const Filter = () => {
  const navigation = useNavigation<NavigationProp>();
  const [category, setCategory] = useState(""); 
  const [categories, setCategories] = useState<any[]>([]); // 👈 dynamic categories
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [catLoading, setCatLoading] = useState(true);

  // 🔥 Fetch categories from backend on mount
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetchCategories();
        setCategories(res);
      } catch (err) {
        console.error("Failed to load categories:", err);
      } finally {
        setCatLoading(false);
      }
    };
    loadCategories();
  }, []);

  const handleFilter = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (category) params.category = category;
      if (minPrice) params.minPrice = Number(minPrice);
      if (maxPrice) params.maxPrice = Number(maxPrice);

      const res = await filterCourses(params);
      setResults(res);
    } catch (err) {
      console.error("Filter error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerContainer}>
            <TouchableOpacity>
                <MaterialIcons name="arrow-back" size={24} color="#111827" onPress={() => navigation.goBack()} />
            </TouchableOpacity>
            <Text style={styles.header}>Filter Courses</Text>
        </View>

      {/* Category */}
      <Text style={styles.label}>Category</Text>
      {catLoading ? (
        <ActivityIndicator size="small" color="#9333ea" />
      ) : (
        <View style={styles.categoryRow}>
  {categories.map((cat) => (
    <TouchableOpacity
      key={cat._id}
      style={[
        styles.categoryButton,
        category === cat._id && styles.categoryButtonActive,
      ]}
      onPress={() => setCategory(cat._id)}
    >
      <Text
        style={[
          styles.categoryText,
          category === cat._id && styles.categoryTextActive,
        ]}
      >
        {cat.title} {/* 👈 use title instead of name */}
      </Text>
    </TouchableOpacity>
  ))}
</View>

      )}

      {/* Price Range */}
      <Text style={styles.label}>Price Range ($)</Text>
      <View style={styles.priceRow}>
        <TextInput
          style={styles.input}
          placeholder="Min"
          keyboardType="numeric"
          value={minPrice}
          onChangeText={setMinPrice}
        />
        <TextInput
          style={styles.input}
          placeholder="Max"
          keyboardType="numeric"
          value={maxPrice}
          onChangeText={setMaxPrice}
        />
      </View>

      {/* Apply Filter */}
      <TouchableOpacity style={styles.filterButton} onPress={handleFilter}>
        <MaterialIcons name="menu" size={18} color="#fff" />
        <Text style={styles.filterButtonText}>Apply Filter</Text>
      </TouchableOpacity>

      {/* Results */}
      <Text style={styles.label}>Results</Text>
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} />
      ) : results.length === 0 ? (
        <Text style={styles.noResult}>No courses found</Text>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
        navigation.navigate('CourseDetails', {
          course: {
            ...item,
            id: item.id ?? item._id,
            price: item.price ?? 0,
            createdAt: item.createdAt ?? '',
            updatedAt: item.updatedAt ?? '',
            lessons: item.lessons
              ? item.lessons.map((lesson: any) => ({
                  ...lesson,
                  id: lesson.id ?? lesson._id,
                }))
              : undefined,
          },
          courseId: item.id ?? item._id,
          isPaid: !!item.price && item.price > 0,
        })
      }>
              <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
              <View style={{ flex: 1 }}>
                <Text style={styles.courseTitle}>{item.title}</Text>
                <Text style={styles.courseDuration}>{item.duration}</Text>
                <Text style={styles.coursePrice}>${item.price}</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}
    </ScrollView>
  );
};

export default Filter;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f9fafb",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 8,
    color: "#374151",
  },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 12,
  },
  categoryButton: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    fontSize: 14,
    color: "#374151",
  },
  categoryTextActive: {
    color: "#fff",
  },
  priceRow: {
    flexDirection: "row",
    marginBottom: 12,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 10,
    marginRight: 8,
    backgroundColor: "#fff",
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 10,
    marginVertical: 16,
  },
  filterButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 6,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
    alignItems: "center",
  },
  thumbnail: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  courseDuration: {
    fontSize: 14,
    color: "#6b7280",
  },
  coursePrice: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#9333ea",
    marginTop: 4,
  },
  noResult: {
    textAlign: "center",
    color: "#6b7280",
    marginVertical: 20,
    fontSize: 15,
  },
  headerContainer:{
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
    paddingTop: 40
  }
});
