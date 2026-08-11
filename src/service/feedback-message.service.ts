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

    setMensagem(state: MessageState) {
        this.mensagemSubject.next(state);
    }

    exibirMensagem(state: MessageState) {
        this.setMensagem(state);
        this.messageService.add({
            severity: state.severity,
            summary: state.summary,
            detail: state.detail,
        });
        setTimeout(() => {
            this.limparMensagem();
        }, 5000);
    }

    exibirErrosResposta(summary: string, response: any) {
        if (typeof response === 'string') {
            this.exibirMensagemErro(summary, response);
            return;
        }

        if (response?.error?.erros?.length > 0) {
            const mensagensFormatadas = response.error.erros
                .map((item: ErroDTO) => item.mensagem)
                .join('\n\r');

            this.exibirMensagemErro(summary, mensagensFormatadas);
        } else if (response?.error?.erro?.length > 0) {
            const mensagensFormatadas = response.error.erro
                .map((item: ErroDTO) => item.mensagem)
                .join('\n\r');
            console.log(mensagensFormatadas);

            this.exibirMensagemErro(summary, mensagensFormatadas);
        } else {
            this.exibirMensagemErro(summary, 'An unexpected error occurred');
        }
    }

    exibirMensagemSucesso(summary: string, detail: string) {
        this.exibirMensagem({ severity: 'success', summary, detail });
    }

    exibirMensagemInfo(summary: string, detail: string) {
        this.exibirMensagem({ severity: 'info', summary, detail });
    }

    exibirMensagemAviso(summary: string, detail: string) {
        this.exibirMensagem({ severity: 'warn', summary, detail });
    }

    exibirMensagemErro(summary: string, detail: string) {
        this.exibirMensagem({ severity: 'error', summary, detail });
    }

    limparMensagem() {
        this.setMensagem({
            severity: 'success',
            summary: '',
            detail: '',
        });
        this.messageService.clear();
    }
}
