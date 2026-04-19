const nama = "witir";
let umur = 18;
function generateBiodata() {
  if(umur > 10 && umur < 23) {
    console.log('lu remaja');
  }
  else if (umur > 23 && umur < 50) {
    console.log('lu dewasa');
  }
  else{
    console.log('lu bocil')
  }
}

generateBiodata();