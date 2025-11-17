import React from 'react';
import { StyleSheet, View } from 'react-native';
import ToDoForm from '../components/ToDoForm.jsx';
import ToDoList from '../components/ToDoList.jsx';

export default function App() {
  const [tasks, setTasks] = React.useState([]);

  const addTask = (taskText) => {
    if (!taskText.trim()) return;              
    if (tasks.includes(taskText.trim())) return; 

    setTasks([...tasks, taskText.trim()]);
  };

  return (
    <View style={styles.container}>
      <ToDoForm addTask={addTask} />
      <ToDoList tasks={tasks} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
  },
});
