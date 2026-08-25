import { Injectable } from '@angular/core';
import { MessageState } from '../dto/menssage-state-dto';
import { BehaviorSubject } from 'rxjs';
import { MessageService } from 'primeng/api';
import { ErroDTO } from '../dto/erro-dto';

@Injectable({
    providedIn: 'root',
})
export class FeedbackMessageService {
    constructor(private messageService: MessageService) {}

    private mensagemSubject = new BehaviorSubject<MessageState>({
        severity: 'success',
        summary: '',
        detail: '',
    });
    mensagem$ = this.mensagemSubject.asObservable();

    setMessage(state: MessageState) {
        this.mensagemSubject.next(state);
    }

    showMessage(state: MessageState) {
        this.setMessage(state);
        this.messageService.add({
            severity: state.severity,
            summary: state.summary,
            detail: state.detail,
        });
        setTimeout(() => {
            this.cleanMessage();
        }, 5000);
    }

    showErrorsResponse(summary: string, response: any) {
        if (typeof response === 'string') {
            this.showErrorMessage(summary, response);
            return;
        }

        if (response?.error?.erros?.length > 0) {
            const formattedMessages = response.error.erros
                .map((item: ErroDTO) => item.mensagem)
                .join('\n\r');

            this.showErrorMessage(summary, formattedMessages);
        } else if (response?.error?.erro?.length > 0) {
            const formattedMessages = response.error.erro
                .map((item: ErroDTO) => item.mensagem)
                .join('\n\r');
            console.log(formattedMessages);

            this.showErrorMessage(summary, formattedMessages);
        } else {
            this.showErrorMessage(summary, 'An unexpected error occurred');
        }
    }

    showSuccessResponse(summary: string, detail: string) {
        this.showMessage({ severity: 'success', summary, detail });
    }

    showInfoResponse(summary: string, detail: string) {
        this.showMessage({ severity: 'info', summary, detail });
    }

    showWarningResponse(summary: string, detail: string) {
        this.showMessage({ severity: 'warn', summary, detail });
    }

    showErrorMessage(summary: string, detail: string) {
        this.showMessage({ severity: 'error', summary, detail });
    }

    cleanMessage() {
        this.setMessage({
            severity: 'success',
            summary: '',
            detail: '',
        });
        this.messageService.clear();
    }
}
