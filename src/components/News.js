import React, { Component } from "react";
import Newsitem from "./Newsitem.js";
import Loading from "./Loading.js";

export class News extends Component {
  static defaultProps={
    country:'us',
    pagesize: 5
  }

  // static propTypes={
  //   country:PropTypes.string,
  //   pagesize:PropTypes.number

  // }
  
  capitalizeFirstLetter=(string)=>{
    return string.charAt(0).toUpperCase()+string.slice(1);
  }
  constructor(props) {
    super(props);
    this.state = {
      articles:[],
      loading: false,
      page:1,
     
    };
     document.title=`${this.capitalizeFirstLetter(this.props.category)}- NewsMaster`
  }

  async updateNews(){
    try {
  let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=6c07b892c578496a99c73b2a7afdd62c&page=${this.props.page}&pagesize=${this.props.pagesize}`;
  this.setState({loading:true});
  let data = await fetch(url);
  let parsedData= await data.json();
  this.setState({articles:parsedData.articles,totalResults:parsedData.totalResults,loading:false})
  } catch (error) {
      console.log("Error",error);
  } 
  }

  async componentDidMount(){
  this.updateNews();
  }
  handlePrevpage=async()=>{
  // let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=6c07b892c578496a99c73b2a7afdd62c&page=${this.state.page-1}&pagesize=${this.props.pagesize}`;
  // this.setState({loading:true});
  // let data = await fetch(url);
  // let parsedData= await data.json();
  // this.setState({
  //   articles:parsedData.articles,
  //   page:this.state.page-1,
  //   loading:false
  // })
  this.setState({
    page:this.state.page - 1
   })
   this.updateNews();
  }
  handleNextpage=async()=>{
    // if (!(this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pagesize))) {
    //   let url=`https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=6c07b892c578496a99c73b2a7afdd62c&page=${this.state.page+1}&pagesize=${this.props.pagesize}`;
    //   this.setState({loading:true});
    //   let data = await fetch(url);
    //   let parsedData= await data.json();
    //   this.setState({
    //   articles:parsedData.articles,
    //   page:this.state.page+1,
    //   loading:false
    // })
   // }
   this.setState({
    page:this.state.page+1
    
   })
   this.updateNews();
 
  }
  render() {
    return (
      <div className="container my-3" >
        <h1 className="text-center" style={{margin: "35px,0px"}}>NewsMaster -Top {this.capitalizeFirstLetter(this.props.category)} Headlines</h1>
        {this.state.loading && <Loading/>}

        <div className="row">
          {!this.state.loading && this.state.articles.map((element)=>{
              return <div className="col-md-4" key={element.url}>
                    <Newsitem
                      title={element.title?element.title.slice(0,45):""}
                      description={element.description?element.description.slice(0,88):""}
                      imgUrl={element.urlToImage}
                      newsUrl={element.url}
                      author={element.author}
                      date={element.publishedAt}
                      source={element.source.name}/>
                </div>

          })}
        </div>

        <div className="container d-flex justify-content-between">
          <button disabled={this.state.page<=1} type="button" className="btn btn-dark "onClick={this.handlePrevpage}> &larr; Previous</button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults/this.props.pagesize)} type="button" className="btn btn-dark" onClick={this.handleNextpage}>Next &rarr;</button>
        </div>
      </div>
    );
  }
}

export default News;
