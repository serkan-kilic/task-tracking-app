import { useTasks } from "@/hooks/useTasks";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  const {data,isPending,isError,error} = useTasks();

  if(isError){
    return(
      <Text>Hata mesajı: {error.message}</Text>
    );
  }
  if(isPending){
    return(
    <Text>Görevler yükleniyor...</Text>
    );
  }
  return (
    <View style={styles.container}>
      {data.map((task) => (
        <Text key={task.id}>{task.title}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
