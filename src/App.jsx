import { useState } from 'react'
import './App.css'
import { Typography,Container,Box,TextField, MenuItem,InputLabel,FormControl,Select,Button, CircularProgress } from '@mui/material';
import axios from 'axios';
function App() {
  const [emailContent,setEmailContent]=useState('');
  const [tone,setTone]=useState('');
  const [generatedReply,setGeneratedReply]=useState('');
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const handleSubmit=async()=>{
    setLoading(true);
    setError('');
    try{
      const response=await axios.post("http://localhost:8080/api/email/generate",{emailContent,tone});
      setGeneratedReply(typeof response.data==='string'?response.data:JSON.stringify(response.data));
    }catch(error){
      setError(`failed to generate ${error}`);
      console.log(error);
    }finally{
      setLoading(false);
    }
  };
  return (
    <Container maxWidth="md" sx={{px:4}}>
      <Typography variant='h4' component='h1' gutterBottom>
          email reply generator
      </Typography>
      <Box sx={{mx:3}}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant='filled'
          label="origianl email content"
          value={emailContent||''}
          onChange={(e)=>setEmailContent(e.target.value)}
          sx={{ mb:2 }}
        />
        <FormControl fullWidth sx={{mb:2}}>
        <InputLabel >Tone (optional)</InputLabel>
        <Select value={tone||''}
          label="Tone (Optional)"
          onChange={(e)=>setTone(e.target.value)}>
          <MenuItem value="">None</MenuItem>
          <MenuItem value="Proffessional">Proffessional</MenuItem>
          <MenuItem value="casual">casual</MenuItem>
          <MenuItem value="friendly">friendly</MenuItem>
        </Select>
      </FormControl>
      <Button variant="contained"
        onClick={handleSubmit}
        disabled={!emailContent||loading}
        fullWidth
      >
        {loading?<CircularProgress size={30}/>:"Generate Reply"}
      </Button>
      </Box>
      
      {error&&(
        <Typography color="error" sx={{mb:2}}>
          {error}
        </Typography>
      )}
      {generatedReply&&(
        <Box sx={{mt:3}}>
          <Typography variant='h6' sx={{mb:2}}>
            generatedReply : 
          </Typography>
          <TextField
          fullWidth
          multiline
          rows={6}
          variant='outlined'
          value={generatedReply|| ''}
          />
          <Button
            variant='outlined'
            sx={{mt:2}}
            onClick={()=>navigator.clipboard.writeText(generatedReply)}>
              copy to Clipboard
          </Button>
        </Box>
      )}
    </Container>
  )
}

export default App
