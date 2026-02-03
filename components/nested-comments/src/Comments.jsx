import React, { useState } from "react";
import "./styles.css";

// Mock Comment Data (initial state)
const mockComments = [
  {
    id: 1,
    text: "Happy New Year folks! What are your resolutions this year?",
    replies: [
      {
        id: 2,
        text: "Same to you. I am planning to join a gym.",
        replies: [
          {
            id: 3,
            text: "I tried last year and gave up.",
            replies: [
              {
                id: 4,
                text: "Good on you, nothing is more important than good health.",
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },
];

// Counter for generating unique IDs
let idCounter = 4;

export default function CommentApp() {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState("");

  // Function to add a reply
  const addReply = (id, text) => {
    const addNestedReply = (commentList) => {
      return commentList.map((comment) => {
        if(comment.id === id) {
            return {
              ...comment,
              replies: [...comment.replies,
                {
                id: ++idCounter,
                text,
                replies:[]
              }]
            }
        }
        return {
          ...comment,
          replies: addNestedReply(comment.replies),
        };
      });
    };

    const deepCopiedData = JSON.parse(JSON.stringify(comments));

   return deepCopiedData?.map((comment)=>{
      return {
        ...comment,
        replies: addNestedReply(comment.replies)
      }
    });

  };


  // Function to add top-level comment
  const addComment = () => {
    // TODO: Your code
    setComments((prev)=>[...prev, {
      id: ++idCounter,
      text: newComment.trim(),
      replies: [],
    }])
  };

  // Recursive Comment Component
  const Comment = ({ comment }) => {
    const [showReplyInput, setShowReplyInput] = useState(false);
    const [replyText, setReplyText] = useState("");

    const handleReply = (e) => {
      // TODO: Your code
      e.stopPropagation();
      e.preventDefault();
      const updatedCommentData = addReply(comment.id,replyText.trim());
      setComments(updatedCommentData);
    };

    return (
      <div className="comment">
        <div>{comment.text}</div>
        <button onClick={() => setShowReplyInput(!showReplyInput)}>
          Add a reply
        </button>

        {showReplyInput && (
          <div className="reply-box">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Type your reply..."
            />
            <button onClick={handleReply}>Submit</button>
          </div>
        )}

        {comment?.replies.length >0  && <div className="replies">
          {
            comment.replies.map((reply)=> <Comment comment={reply}/>)
          }
        </div>}
      </div>
    );
  };

  return (
    <div className="App">
      <h2>Comment Section</h2>
      <div className="new-comment">
        <input
          type="text"
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Type a comment..."
        />
        <button onClick={addComment}>Add Comment</button>
      </div>

      {comments.length > 0 && <div className="comments">
        {
          comments.map((comment)=><Comment comment={comment}/>)
        }
      </div>}
    </div>
  );
}
