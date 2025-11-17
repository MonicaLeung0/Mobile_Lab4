import { Text, View } from 'react-native';

export default function ToDoList({ tasks }) {
  return (
    <View>
      {tasks.map((task, index) => (
        <Text key={index} style={{ fontSize: 18, marginBottom: 5 }}>
          • {task}
        </Text>
      ))}
    </View>
  );
}
