
import users from '../testdata/user.json'
import adminSearch from '../testdata/adminSearch.json'
import type { UserTestData } from '../interfaces/Userdata'
import type { adminSearchData } from '../interfaces/adminSearchData'

//export class testData{
   // static getUsers() : UserTestData{
        //return users as UserTestData
   // }
//}



export class TestData {
   static getUser():UserTestData{
     return user as UserTestData
   }

   static getAdminUser():adminSearchData{
    return adminSearch as adminSearchData
   }
}