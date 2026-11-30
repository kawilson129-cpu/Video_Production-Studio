import React from 'react';
import {Composition,registerRoot} from 'remotion';
import {Film} from './Film';
const Root=()=> <>
 <Composition id="DeRexi60" component={Film} width={1920} height={1080} fps={60} durationInFrames={3600} defaultProps={{cut:60,title:'A New Standard',tagline:'Clarity meets governance.',silent:false}}/>
 <Composition id="DeRexi60Fallback" component={Film} width={1920} height={1080} fps={30} durationInFrames={1800} defaultProps={{cut:60,title:'A New Standard',tagline:'Clarity meets governance.',silent:false}}/>
 <Composition id="DeRexi30" component={Film} width={1920} height={1080} fps={60} durationInFrames={1800} defaultProps={{cut:30,title:'A New Standard',tagline:'Clarity meets governance.',silent:false}}/>
 <Composition id="DeRexi15" component={Film} width={1920} height={1080} fps={60} durationInFrames={900} defaultProps={{cut:15,title:'A New Standard',tagline:'Clarity meets governance.',silent:false}}/>
</>;
registerRoot(Root);
