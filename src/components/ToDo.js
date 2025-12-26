import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

// ICONS
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import IconButton from "@mui/material/IconButton";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useContext,useState } from "react";
import { TodosContext } from '../context/TodosContext';


export default function Todo({ todo, handleCheck }) {
  const [showDeleteDialog,setShowDeleteDialog]= useState(false)
  const [showUpdateDialog,setShowUpdateDialog]= useState(false)
  const [updateTodo,setUptateTodo]=useState({title:todo.title,details:todo.details})
  const { todos, setTodos } = useContext(TodosContext);

  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos));
  }
  function handleDeleteClick(){
    setShowDeleteDialog(true)
  }
  function handleUpdateClick(){
    setShowUpdateDialog(true)
  }
  
   function handleDeleteDilogClose(){
    setShowDeleteDialog(false)
  }
  function handleUpdateClose(){
    setShowUpdateDialog(false)
  }
  function handleDeleteConfirm(){
    const updatedTodos = todos.filter((t)=>{
      if(t.id==todo.id){
        return false
      }else{
        return true
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos));

  }

  function handleUpdateConfirm(){
    const updatedTodos = todos.map((t)=>{
      if(t.id==todo.id){
        return{...t,title: updateTodo.title,details: updateTodo.details};
      }else{
        return t;
      }
    })
    setTodos(updatedTodos);
    setShowUpdateDialog(false);
    localStorage.setItem("todos",JSON.stringify(updatedTodos));
  }
  return (
    <>
    {/*رسالة الحزف */}
     <Dialog
     style={{direction:"rtl"}}
     onClose={handleDeleteDilogClose}
        open={showDeleteDialog}
        
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          هل انت متاكد من خذف الملف ؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع عن الحذف
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDilogClose}>اغلاق</Button>
          <Button  autoFocus onClick={handleDeleteConfirm}>
            احذف
          </Button>
        </DialogActions>
      </Dialog>
      {/*رسالة الحزف */}
      {/*تعديل */}
<Dialog
     style={{direction:"rtl"}}
     onClose={handleUpdateClose}
        open={showUpdateDialog}
        
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          تعديل الملف
        </DialogTitle>
        <DialogContent>
          <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="عنوان الملف"
              fullWidth
              variant="standard"
              value={updateTodo.title}
              onChange={(e)=>{
                setUptateTodo({...updateTodo,title: e.target.value})
              }}
            />

            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="email"
              label="التفاصيل"
              fullWidth
              variant="standard"
              value={updateTodo.details}
              onChange={(e)=>{
                setUptateTodo({...updateTodo,details: e.target.value})
              }}
            />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>اغلاق</Button>
          <Button  autoFocus onClick={handleUpdateConfirm}>
           تعديل
          </Button>
        </DialogActions>
      </Dialog>
      {/*تعديل */}
      <Card
        className="todoCard"
        sx={{
          minWidth: 275,
          background: "#283593",
          color: "white",
          marginTop: 5,
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid xs={8}>
              <Typography variant="h5" sx={{ textAlign: "right",textDecoration: todo.isCompleted ? "line-through" : "none"}}>
                {todo.title}
              </Typography>

              <Typography variant="h6" sx={{ textAlign: "right" }}>
                {todo.details}
              </Typography>
            </Grid>

            {/* ACTION BUTTONS */}
            <Grid
              xs={4}
              display="flex"
              justifyContent="space-around"
              alignItems="center"
            >
              {/* CHECK ICON BUTTON */}
              <IconButton
                onClick={() => {
                  handleCheckClick();
                }}
                className="iconButton"
                aria-label="CHECK "
                style={{
                  color: todo.isCompleted ? "white" : "#8bc34a",
                  background: todo.isCompleted ? "#8bc34a" : "white",
                  border: "solid #8bc34a 3px",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/*== CHECK ICON BUTTON ==*/}

              <IconButton
              onClick={handleUpdateClick}
                className="iconButton"
                aria-label="Update"
                style={{
                  color: "#1769aa",
                  background: "white",
                  border: "solid #1769aa 3px",
                }}
                
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>

              <IconButton
              
                className="iconButton"
                aria-label="delete"
                style={{
                  color: "#b23c17",
                  background: "white",
                  border: "solid #b23c17 3px",
                }}
                onClick={handleDeleteClick}
              >
                <DeleteOutlineOutlinedIcon />
              </IconButton>
            </Grid>
            {/*== ACTION BUTTONS ==*/}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}