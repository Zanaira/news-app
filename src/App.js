import './App.css';
import NavBar from './components/NavBar';
import React, { Component } from 'react';
import News from './components/News';
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default class App extends Component {
  pagesize=6
  render() {
    return (
      <div>
        <BrowserRouter>
          <NavBar />
          <Routes>
            <Route exact path="/" element={<News key="general" pagesize={this.pagesize} country="us" category="general" />} ></Route>
            <Route exact path="/general" element={<News key="general" pagesize={this.pagesize} country="us" category="general" />} ></Route>
            <Route exact path="/business" element={<News key="business" pagesize={this.pagesize} country="us" category="business" />} ></Route>
            <Route exact path="/entertainment" element={<News key="entertainment" pagesize={this.pagesize} country="us" category="entertainment" />} ></Route>
            <Route exact path="/health" element={<News key="health" pagesize={this.pagesize} country="us" category="health" />} ></Route>
            <Route exact path="/science" element={<News key="science" pagesize={this.pagesize} country="us" category="science" />} ></Route>
            <Route exact path="/sports" element={<News key="sports" pagesize={this.pagesize} country="us" category="sports" />} ></Route>
            <Route exact path="/technology" element={<News key="technology" pagesize={this.pagesize} country="us" category="technology" />} ></Route>
          </Routes>
        </BrowserRouter>
      </div>
    );
  }
}
