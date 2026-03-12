// import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';

// export default function LoginScreen({ navigation }) {

//   return (
//     <View style={styles.container}>

//       <Text style={styles.title}>🎬 Movie App</Text>
//       <Text style={styles.subtitle}>Login to continue</Text>

//       <TextInput
//         placeholder="Username"
//         style={styles.input}
//       />

//       <TextInput
//         placeholder="Password"
//         secureTextEntry
//         style={styles.input}
//       />

//       <TouchableOpacity
//         style={styles.button}
//         onPress={() => navigation.navigate("MovieList")}
//       >
//         <Text style={styles.buttonText}>LOGIN</Text>
//       </TouchableOpacity>

//     </View>
//   );
// }

// const styles = StyleSheet.create({

//   container:{
//     flex:1,
//     justifyContent:'center',
//     padding:30,
//     backgroundColor:'#0f172a'
//   },

//   title:{
//     fontSize:32,
//     fontWeight:'bold',
//     color:'white',
//     textAlign:'center',
//     marginBottom:10
//   },

//   subtitle:{
//     color:'#cbd5e1',
//     textAlign:'center',
//     marginBottom:40
//   },

//   input:{
//     backgroundColor:'white',
//     padding:14,
//     borderRadius:10,
//     marginBottom:15
//   },

//   button:{
//     backgroundColor:'#6366f1',
//     padding:15,
//     borderRadius:10,
//     alignItems:'center'
//   },

//   buttonText:{
//     color:'white',
//     fontWeight:'bold'
//   }

// });