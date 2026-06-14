import "./App.css";
import Header from "./Header";
import Input from "./Input";
import Filter from "./Filter";
import InfoDo from "./InfoDo";
import AppRoutes from "./AppRoutes";
import { setTokenF } from "./redux/slices/authSlice";
import { useAppDispatch, useAppSelector } from "./hooks/hooks";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Registration from "./Registration";
import Login from "./Login";
import { getTasks } from "./api/tasks";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      dispatch(setTokenF(token));
    }

    dispatch(getTasks());
  }, [dispatch]);
  const tokenF = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    //loadTasks();
  }, [tokenF]);

  return (
    <>
      {localStorage.getItem("token") ? (
        <>
          <Header />
          <Input />
          <AppRoutes />
          <Filter />
          <InfoDo />
        </>
      ) : (
        <>
          <Registration />
          <Login></Login>
        </>
      )}
    </>
  );
}

export default App;
