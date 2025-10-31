import { LightningElement, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
// import LEAVE_OBJECT, NAME_FIELD, etc. if saving directly
import createLeaveRequest from '@salesforce/apex/LeaveRequestController.createLeaveRequest'
import getRecipe from '@salesforce/apex/spoonacularCtrl.getRecipe';

export default class LeaveRequestForm extends LightningElement {
    @track startDate = '';
    @track endDate = '';
    @track leaveType = '';
    @track reason = '';
    leaveTypeOptions = [
        { label: 'Sick', value: 'Sick' },
        { label: 'Casual', value: 'Casual' },
        { label: 'Earned', value: 'Earned' }
    ];

    handleChange(event) {
        this[event.target.name] = event.target.value;
    }

    handleSubmit() {
        // Add validation and save logic here, e.g., call Apex or use lightning-record-form
        const requestData = { Start_Date__c: this.startDate, End_Date__c: this.endDate, Leave_Type__c: this.leaveType, Reason__c: this.reason }
        let lrId;
        let error = false;
        createLeaveRequest({ request: requestData }).then(data => {
            console.log(JSON.stringify(data))
        }).catch(error => {
            console.log(error)
            error = true
        })
        this.dispatchEvent(
            new ShowToastEvent({
                title: error ? 'Error' : 'Success',
                message: error ? 'Something went Wrong' : 'Leave Request Submitted',
                variant: error ? 'error' : 'success'
            })
        );
        if (!error) {
            this.startDate = ''
            this.endDate = ''
            this.leaveType = ''
            this.reason = ''
        }
        // Reset form (optional)
    }
}
