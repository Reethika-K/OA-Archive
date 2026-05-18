import React from "react";
import axios from "axios";
import {useForm} from "react-hook-form";
import {Form, Button, Card} from "react-bootstrap";

function Upload(){
    const API = "http://localhost:3000/questions";
    const {register, handleSubmit} = useForm();

    const onSubmit = async(data) =>{
        try{
            data.year = Number(data.year);
            await axios.post(API,data);
            alert("Question Uploaded")
        }catch(error){
            alert(error.response.data.message);
        }
    };

    return(
        <Card className="p-4 shadow">
            <h2 className="mb-4">Upload Question</h2>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3">
                    <Form.Label>Title</Form.Label>
                    <Form.Control type="text" placeholder="Enter Title"{...register("title")}/>
                </Form.Group>

                <Form.Group className="mb-3">
                    <Form.Label>Question</Form.Label>
                    <Form.Control as="textarea" rows={6} placeholder="Enter Question" {...register("question")}/>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Company</Form.Label>
                    <Form.Select {...register("company")}>
                        <option value="">Select Company</option>
                        <option value="Amazon">Amazon</option>
                        <option value="Wells Fargo">Wells Fargo</option>
                        <option value="PayPal">PayPal</option>
                        <option value="JPMC">JPMC</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Topic</Form.Label>
                    <Form.Select {...register("topic")}>
                        <option value="">Select Topic</option>
                        <option value="Arrays">Arrays</option>
                        <option value="Strings">Strings</option>
                        <option value="Graphs">Graphs</option>
                        <option value="Trees">Trees</option>
                        <option value="DP">DP</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Year</Form.Label>
                    <Form.Select {...register("year")}>
                        <option value="">Select Year</option>
                        <option value="2023">2023</option>
                        <option value="2024">2024</option>
                        <option value="2025">2025</option>
                        <option value="2026">2026</option>
                    </Form.Select>
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Platform</Form.Label>
                    <Form.Control type="text" placeholder="eg:HackerRank" {...register("platform")}/>
                </Form.Group>
                <Button variant="primary" type="submit">Upload</Button>
            </Form>
        </Card>
    );
}
export default Upload;