import multer  from "multer";


export const customValidation={

Image:["image/bmp","image/jpeg","image/x-png","image/png","image/gif"],
pdf:["application/pdf"],
excel:["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
word:["application/vnd.openxmlformats-officedocument.wordprocessingml.document"]

}


function uploadFile(customValidation=[]){

    const storage = multer.diskStorage({})
    
    function fileFilter(req,file,cb){
     
    if(customValidation.includes(file.mimetype)){
        cb(null,true)

    } 
    else{
        cb("invalid format",false)
    }



    } 
    

      const upload = multer({storage})
      return upload

}


export default uploadFile