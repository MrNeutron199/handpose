import React, { useRef } from "react";
// import logo from './logo.svg';
import * as tf from "@tensorflow/tfjs";
import * as handpose from "@tensorflow-models/handpose";
import Webcam from "react-webcam";
import "./App.css";
import { drawHand } from "./utilities";

// class WebcamClass extends Webcam {
//   constructor(props) {
//     super(props);
//     this.state = {
//       webcamEnabled: true,
//       modelLoaded: false,
//       model: null,
//     };
//   }
//   setCam = (webcam) => {
//     this.webcam = webcam;
//   };
//   setCanvas = (canvas) => {
//     this.canvas = canvas;
//   };
//   start = () => {
//     this.setState({ webcamEnabled: true });
//     let stream = this.webcam.video.srcObject;
//     if (!stream) {
//       navigator.mediaDevices
//         .getUserMedia({
//           audio: false,
//           video: true,
//         })
//         .then((stream) => {
//           this.webcam.video.srcObject = stream;
//         });
//     }
//   };
//   stop = () => {
//     this.setState({ webcamEnabled: false });
//     let stream = this.webcam.video.srcObject;
//     if (stream) {
//       stream.getTracks().forEach((track) => track.stop());
//       this.webcam.video.srcObject = null;
//     }
//   };
//   draw = () => {
//     if (this.state.model) {
//       const model = this.state.model;
//       model.estimateHands(this.webcam.video).then((hands) => {
//         const ctx = this.canvas.getContext("2d");
//         if (ctx) {
//           drawHand(hands, ctx);
//         } else {
//           console.log("Cannot Draw");
//         }
//       });
//     }
//   };
//   render() {
//     return (
//       <>
//         <div className="webcamArea">
//           <Webcam
//             audio={false}
//             ref={this.setCam}
//             style={{ height: 480, width: 640, zIndex: 1 }}
//           ></Webcam>
//           <canvas
//             ref={this.setCanvas}
//             style={{ position: "absolute", zIndex: 2, height: 480, width: 640 }}
//           ></canvas>
//           <div className="controlDiv">
//             {this.state.webcamEnabled ? (
//               <button onClick={this.stop}>Disable Cam</button>
//             ) : (
//               <button onClick={this.start}>Enable Cam</button>
//             )}
//             <button onClick={this.draw}>Detect Hands</button>
//           </div>
//         </div>
//       </>
//     );
//   }
// }
function App() {
//   const webcamRef = useRef(null);
//   handpose.load().then((model) => {
//     setTimeout(() => {
//       let w = webcamRef.current;
//       if (w) {
//         w.state.model = model;
//         w.state.modelLoaded = true;
//         console.log("Assigned loaded model to Model");
//       }
//     }, 5000);
//   });
//   return <WebcamClass ref={webcamRef}></WebcamClass>;


  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const runHandpose = async () => {
  	const net = await handpose.load();
  	console.log('Handpose model loaded.');
  	//  Loop and detect hands
  	setInterval(() => {
  		detect(net);
  	}, 100);
  };

  const detect = async (net) => {
  	// Check data is available
  	if (
  		typeof webcamRef.current !== 'undefined' &&
  		webcamRef.current !== null &&
  		webcamRef.current.video.readyState === 4
  	) {
  		const video = webcamRef.current.video;
  		const videoWidth = webcamRef.current.video.videoWidth;
  		const videoHeight = webcamRef.current.video.videoHeight;

  		webcamRef.current.video.width = videoWidth;
  		webcamRef.current.video.height = videoHeight;

  		canvasRef.current.width = videoWidth;
  		canvasRef.current.height = videoHeight;

  		const hand = await net.estimateHands(video);

  		const ctx = canvasRef.current.getContext('2d');
  		drawHand(hand, ctx);
  	}
  };

  runHandpose();

  return (
  	<div className="App">
  		<header className="App-header">
  			<Webcam
  				ref={webcamRef}
  				style={{
  					position: 'absolute',
  					marginLeft: 'auto',
  					marginRight: 'auto',
  					left: 0,
  					right: 0,
  					textAlign: 'center',
  					zindex: 9,
  					width: 640,
  					height: 480,
  				}}
  			/>

  			<canvas
  				ref={canvasRef}
  				style={{
  					position: 'absolute',
  					marginLeft: 'auto',
  					marginRight: 'auto',
  					left: 0,
  					right: 0,
  					textAlign: 'center',
  					zindex: 9,
  					width: 640,
  					height: 480,
  				}}
  			/>
  		</header>
  	</div>
  );
}

export default App;
