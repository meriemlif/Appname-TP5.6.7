import { View, Text, FlatList, TouchableOpacity, StyleSheet, RefreshControl } from "react-native";
import { useEffect, useState, useCallback } from "react";
import { useTodoStore } from "../store/useTodoStore";
import AppBar from "../components/AppBar";
import { deleteTodoOffline, loadTodos } from "../services/database";

export default function TodoListScreen({ navigation }) {
  const { todos, addTodo, deleteTodo } = useTodoStore();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    addTodo({ id: 1, title: "Faire les courses" });
    addTodo({ id: 2, title: "Sortir le chien" });
    addTodo({ id: 3, title: "Coder une app RN" });
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    const dbTodos = loadTodos();
    dbTodos.forEach((t) => {
      if (!todos.find((todo) => todo.id === t.id)) {
        addTodo(t);
      }
    });
    setRefreshing(false);
  }, [todos, addTodo]);

  const handleDelete = (id) => {
    deleteTodoOffline(id);
    deleteTodo(id);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <AppBar title="Mes tâches" />

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <TouchableOpacity
              style={{ flex: 1 }}
              onPress={() =>
                navigation.navigate("Détails", item)
              }
            >
              <Text style={{ padding: 10, fontSize: 18 }}>
                {item.title}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => handleDelete(item.id)}
            >
              <Text style={styles.deleteButtonText}>🗑</Text>
            </TouchableOpacity>
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  deleteButton: {
    padding: 10,
    marginRight: 8,
  },
  deleteButtonText: {
    fontSize: 20,
  },
});
