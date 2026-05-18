import React,{useState, useEffect} from "react";
import { Card, Button, Form, Row, Col, CardBody } from "react-bootstrap";
import axios from "axios";
function View(){
    const API = "http://localhost:3000/questions";
    const [questions, setQuestions] = useState([]);
    const [company, setCompaby] = useState("");
    const [year, setYear] = useState("");

    const fetchQuestions = async()=>{
        try{
            let url = API;
            if(company || year){
                url = `${API}/filter?`;
                if(company) url += `company=${company}&`;
                if(year) url += `year=${year}`;                
            }
            const res = await axios.get(url);
            setQuestions(res.data);
        }catch(error){
            alert(error.response.data.message);
        }
    };

    useEffect(()=>{
        fetchQuestions();
    },[]);

    return(
        <div>
            <h2>View Question</h2>
            <Row className="mb-4">
                <Col>
                    <Form.Select value={company} onChange={(e)=>setCompaby(e.target.value)}>
                        <option value="">Select Company</option>
                        <option value="Amazon">Amazon</option>
                        <option value="Wells Fargo">Wells Fargo</option>
                        <option value="PayPal">PayPal</option>
                        <option value="JPMC">JPMC</option>
                    </Form.Select>   
                </Col>
                <Col>
                    <Form.Select value={year} onChange={(e)=>setYear(e.target.value)}>
                        <option value="">Select Year</option>
                        <option value="2023">2023</option>
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </Form.Select>
                </Col>
            </Row>             
            <button onClick={fetchQuestions}>Filter</button>
            <hr />
            {questions.length===0?<p>Question Not Found</p>:
            questions.map((q,idx)=>(
                <div>
                    <Card>
                        <Card.Body>
                            <Card.Title>{q.title}</Card.Title>
                            <Card.Text><b>Company:</b>{q.company}</Card.Text>
                            <Card.Text><b>Topic:</b>{q.topic}</Card.Text>
                            <Card.Text><b>Year:</b>{q.year}</Card.Text>
                            <Card.Text><b>Platform:</b>{q.platform}</Card.Text>
                            <Card.Text>{q.question}</Card.Text>
                        </Card.Body>
                    </Card>
                </div>
            ))}
        </div>
    );
}
export default View;