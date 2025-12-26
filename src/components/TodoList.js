import { useContext, useState } from "react";
import { TodosContext } from "../context/TodosContext";
import Todo from "./ToDo";
import { v4 as uuidv4 } from "uuid";
import Stack from '@mui/material/Stack';
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import Grid2 from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import {useEffect} from "react";
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';



export default function TodoList() {
  const { todos, setTodos } = useContext(TodosContext);
  const [titleInput, setTitleInput] = useState("");
const [displayedTodosType,setDisplayedTodosType]=useState("all");

{/*فيلتر غير مكتمل */}
const completedTodos=todos.filter((t)=>{
return t.isCompleted

})
const notCompletedTodos=todos.filter((t)=>{
return !t.isCompleted

})
let todosToBeRendered=todos
if(displayedTodosType=="completed")
{
  todosToBeRendered=completedTodos
}else if(displayedTodosType=="non-completed")
{
todosToBeRendered=notCompletedTodos
}else{
  todosToBeRendered=todos
}

{/*فيلتر غير مكتمل */}

 useEffect(() => {
  console.log("calling use effect");
  
    const storageTodos = JSON.parse(localStorage.getItem("todos"));
    
      setTodos(storageTodos);
    
  
}, []);

  function changeDisplayedType(e){
setDisplayedTodosType(e.target.value)
  }
  function handleAddClick() {
    const newTodo = {
      id: uuidv4(),
      title: titleInput,
      details: "",
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    localStorage.setItem("todos",JSON.stringify(todos))
    setTitleInput("");
  }
{/**/}
  return (
    <Container maxWidth="sm">
      <Card sx={{ minWidth: 275 }} style={{
        maxHeight: "80vh",overflow:"scroll"
      }}>
        <CardContent>
          <Typography variant="h4" style={{ fontWeight: "bold" }}>
            مهامي
          </Typography>
    <ToggleButtonGroup
      value={displayedTodosType}
      onChange={changeDisplayedType}
      aria-label="text formatting"
    >
      
      <ToggleButton value="all" aria-label="italic">
       الكل
      </ToggleButton>
      <ToggleButton value="completed" aria-label="underlined">
        المكتمل 
      </ToggleButton>
      <ToggleButton value="non-completed" aria-label="underlined">
        غير مكتمل 
      </ToggleButton>
    </ToggleButtonGroup>
          <Divider />
     
  
          {/* عرض المهام */}
          {todosToBeRendered.map((t) => (
            <Todo key={t.id} todo={t} />
          ))}

          {/* إدخال مهمة جديدة */}
          <Grid2 container spacing={2} style={{ marginTop: "20px" }}>
            <Grid2 xs={8}>
              <TextField
                fullWidth
                label="عنوان المهمة"
                variant="outlined"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
              />
            </Grid2>
            <Grid2 xs={4}>
              <Button
                fullWidth
                variant="contained"
                onClick={handleAddClick}
                disabled={titleInput.length<=0}
              >
                إضافة
              </Button>
            </Grid2>
          </Grid2>
        </CardContent>
      </Card>
    </Container>
  );
}