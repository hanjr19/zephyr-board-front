import { User } from "@/types/interface";
import ResponseDto from "../response.dto";

//★★★★★★★ User 를 확장했다는데 무슨말일까...
export default interface GetSignInUserResponseDto extends ResponseDto, User{
    
}