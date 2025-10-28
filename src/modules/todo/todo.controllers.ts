import express, { Request, Response } from "express";

interface ToDo {
  id: number;
  name: string;
  age: number;
}
const data: ToDo[] = [];

const getAllData = (req: Request, res: Response) => {
  try {
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Server crush: ${error}`,
    });
  }
};
const postData = (req: Request, res: Response) => {
  try {
    const { name, age } = req.body;
    const newToDo: ToDo = {
      id: Date.now(),
      name,
      age,
    };
    data.push(newToDo);
    res.status(201).json({ success: true, data: newToDo });
  } catch (error) {
    res.status(500).json({ success: false, error: `Server crush: ${error}` });
  }
};
const patchData = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, age } = req.body;
    const item = data.find((el) => el.id === Number(id));

    if (!item) {
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    }

    if (name !== undefined) item.name = name;
    if (age !== undefined) item.age = age;

    res.status(200).json({ success: true, data: item });
  } catch (error) {
    res
      .status(500)
      .json({ success: false, error: `Error in patchData: ${error}` });
  }
};
const putData = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, age } = req.body;
    if (!name || !age) {
      return res.status(404).json({
        success: false,
        message: "404",
      });
    }
    const item = data.find((el: any) => el.id === Number(id));
    if (item) item.name = name;
    if (item) item.age = age;
    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in putData: ${error}`,
    });
  }
};
const deleteData = (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const index = data.findIndex(
      (item: { name: string; age: number }) => item.name === name
    );
    data.splice(index, 1);
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in deleteData: ${error}`,
    });
  }
};

export default {
  getAllData,
  postData,
  patchData,
  putData,
  deleteData,
};
