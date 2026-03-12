// import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
// import { useState, useEffect } from 'react';

// export default function MovieListScreen({ navigation, route }) {

//   const [movies,setMovies] = useState([
//     {id:'1',title:'Interstellar',year:'2014',rating:'9.5'},
//     {id:'2',title:'Avengers Endgame',year:'2019',rating:'9.0'}
//   ])

//   useEffect(() => {
//     if(route.params?.newMovie){
//       setMovies(prev => [...prev, route.params.newMovie])
//     }
//   }, [route.params?.newMovie])

//   const deleteMovie = (id) => {
//     setMovies(movies.filter(movie => movie.id !== id))
//   }

//   return (
//     <View style={styles.container}>

//       <Text style={styles.header}>🎬 Movie List</Text>

//       <FlatList
//         data={movies}
//         keyExtractor={(item)=>item.id}
//         renderItem={({item})=>(
//           <View style={styles.card}>

//             <View>
//               <Text style={styles.movie}>{item.title}</Text>
//               <Text style={styles.info}>📅 {item.year}   ⭐ {item.rating}</Text>
//             </View>

//             <TouchableOpacity
//               style={styles.deleteButton}
//               onPress={()=>deleteMovie(item.id)}
//             >
//               <Text style={styles.deleteText}>🗑</Text>
//             </TouchableOpacity>

//           </View>
//         )}
//       />

//       <TouchableOpacity
//         style={styles.fab}
//         onPress={()=>navigation.navigate("AddMovie")}
//       >
//         <Text style={styles.fabText}>+</Text>
//       </TouchableOpacity>

//     </View>
//   )
// }

// const styles = StyleSheet.create({

// container:{
// flex:1,
// backgroundColor:'#0f172a',
// padding:20
// },

// header:{
// color:'white',
// fontSize:28,
// fontWeight:'bold',
// marginBottom:20
// },

// card:{
// backgroundColor:'#1e293b',
// padding:15,
// borderRadius:10,
// marginBottom:12,
// flexDirection:'row',
// justifyContent:'space-between',
// alignItems:'center'
// },

// movie:{
// color:'white',
// fontSize:18,
// fontWeight:'bold'
// },

// info:{
// color:'#cbd5e1',
// fontSize:14,
// marginTop:4
// },

// deleteButton:{
// backgroundColor:'#ef4444',
// padding:8,
// borderRadius:6
// },

// deleteText:{
// color:'white',
// fontSize:16
// },

// fab:{
// position:'absolute',
// right:20,
// bottom:20,
// backgroundColor:'#6366f1',
// width:60,
// height:60,
// borderRadius:30,
// justifyContent:'center',
// alignItems:'center',
// shadowColor:'#000',
// shadowOpacity:0.3,
// shadowRadius:5
// },

// fabText:{
// color:'white',
// fontSize:32,
// fontWeight:'bold'
// }

// })