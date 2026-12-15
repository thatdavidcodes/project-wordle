export * from './WonBanner';

function WonBanner({numOfGuesses}){
  return (
      <p>
        <strong>Congratulations!</strong> Got it in
        <strong>&nbsp;{numOfGuesses} guesses</strong>
      </p>
  );
}


export default WonBanner;
