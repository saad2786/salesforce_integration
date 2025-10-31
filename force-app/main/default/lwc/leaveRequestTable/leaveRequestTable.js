import { LightningElement, wire, track } from 'lwc';
import getUserLeaveRequests from '@salesforce/apex/LeaveRequestController.getUserLeaveRequests';
import USER_ID from '@salesforce/user/Id';
import { refreshApex } from '@salesforce/apex';

const columns = [
    { label: 'Start Date', fieldName: 'Start_Date__c', type: 'date' },
    { label: 'End Date', fieldName: 'End_Date__c', type: 'date' },
    {
        label: 'Status',
        fieldName: 'Status__c',
        type: 'customStatus'
    },
    { label: 'Type', fieldName: 'Type__c', type: 'text' },
    { label: 'Reason', fieldName: 'Reason__c', type: 'text' }
];
export default class LeaveRequestTable extends LightningElement {
    columns = columns;
    data = []
    result;
    @wire(getUserLeaveRequests, { userId: USER_ID }) getLeaveRequests(result) {
        this.result = result
        const { data, error } = result
        if (data) {
            this.data = data.map(item =>{
                return {...item }
            })
            console.log(data)
        }
        else {
            console.log(error)
        }
    }
    connectedCallback() {
        this.refreshApexCall()
    }
    refreshApexCall() {
        refreshApex(this.result)
    }
}
