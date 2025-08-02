import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import Spinner from './Spinner';
import "./Blogs.css"

const Blogs = () => {
    //consume
    const {posts,loading} = useContext(AppContext);
    console.log("Printing inside blogs component");
    console.log(posts);


  return (
    <div className='blog-section'>
    {
        loading ? 

        (<div className="spinner-wrapper"><Spinner /></div>) : 

        (   
            posts.length === 0 ? 
            (<div>
                <p>No Post Found</p>
            </div>) : 
            (posts.map( (post) => (
                <div key={post.id}>
                    <p className="blog-title">{post.title}</p>
                    <p className='cate-auth'>
                        By <span className='author'>{post.author}</span> on <span className='category'>{post.category} </span>
                    </p>
                    <p className='date'>Posted on {post.date}</p>
                    <p className='content'>{post.content}</p>
                    <div className='flex gap-x-3'>
                        {post.tags.map( (tag, index) => {
                            return <span key={index} className="tags">{` #${tag}`}</span>
                        } )}
                    </div>
                </div>
            ) ))
        ) 
    }
      
    </div>
  )
}

export default Blogs
