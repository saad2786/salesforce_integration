public with sharing class LeaveRequestController {
    // public class LeaveRequestWrapper{
        //     @AuraEnabled public Id id{get;set;}
        //     @AuraEnabled public User employee{get;set;}
        //     @AuraEnabled public String leaveType{get;set;}
        //     @AuraEnabled public Date startDate{get;set;}
        //     @AuraEnabled public Date endDate{get;set;}
        //     @AuraEnabled public String reason{get;set;}
        //     @AuraEnabled public String status{get;set;}
        //     @AuraEnabled public Boolean success{get;set;}
        //     @AuraEnabled public String message{get;set;}
        //     // public LeaveRequestWrapper(Leave_Request__c request){
            //     //      this.id = request.Id;
            //     //      this.employee = request.Employee__c;
            //     //      this.leaveType = request.Leave_Type__c;
            //     //      this.startDate = request.Start_Date__c;
            //     //      this.endDate = request.End_Date__c;
            //     //      this.reason = request.Reason__c;
            //     //      this.status = request.Status__c;
        //     // }
    // }
    public class MyResponseClass {
        @AuraEnabled public Boolean success;
        @AuraEnabled public String message;
        @AuraEnabled public List<Leave_Request__c> records;
    }
    @AuraEnabled
    public static Leave_Request__c createLeaveRequest(Leave_Request__c request) {
        MyResponseClass response = new MyResponseClass();
        try {
            if(request != NULL){
                request.Employee__c = UserInfo.getUserId();
                insert request;
                return request;
            }
            else {
                throw new AuraHandledException('Your request is null');
            }
            
        } catch (AuraHandledException e) {
            System.debug('Error'+e.getMessage());
        }
        return null;
    }
    @AuraEnabled(cacheable=true)
    public static List<Leave_Request__c> getUserLeaveRequests(Id userId) {
        try {
            List<Leave_Request__c> requests = [SELECT Id, Employee__c, Status__c, Start_Date__c, End_Date__c, Reason__c FROM Leave_Request__c WHERE Employee__c =:userId];
            return requests;
        } catch (AuraHandledException e) {
            System.debug('Error'+e.getMessage());
        }
        return null;
    }
    @AuraEnabled(cacheable=true)
    public static List<Leave_Request__c> getAllLeaveRequests() {
        try {
            List<Leave_Request__c> requests = [SELECT Id, Employee__c, Status__c, Start_Date__c, End_Date__c, Reason__c FROM Leave_Request__c ];
            return requests;
        } catch (AuraHandledException e) {
            System.debug('Error'+e.getMessage());
            
        }
        return null;
    }
    @AuraEnabled
    public static Object updateLeaveStatus(Id leaveId, String status) {
        try {
            Leave_Request__c request = [SELECT Id, Status__c FROM Leave_Request__c WHERE Id = :leaveId LIMIT 1];
            request.Status__c = status;
            UPDATE request;
            
        } catch (AuraHandledException e) {
            System.debug('Error'+e.getMessage());
        }
        return null;
    }
}