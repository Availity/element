import{j as e}from"./iframe-8FkEcT6I.js";import{C as a}from"./TextField-Bus9RmTQ.js";import{B as s}from"./index-C3D6_HTH.js";import{P as l}from"./index-C2vU_2t-.js";import{T as d}from"./index-BGm_ytPu.js";import{G as n}from"./index-ziW4p0Ih.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-CtZkGfgm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BKJ3mAIy.js";import"./index-D42XZoZt.js";import"./index-MVgG_W0q.js";import"./index-c0-xqsqG.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-B9B1nEdz.js";import"./memoTheme-C2F4pzxA.js";import"./styled-BDaoPkeP.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-Cwb6t2yW.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-DpOWKDro.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-tvYHC6wC.js";import"./SelectFocusSourceContext-CH-Ww0vm.js";import"./useSlot-WMbjaIPL.js";import"./mergeSlotProps-Ded430Q7.js";import"./useForkRef-Bknt8_UT.js";import"./useSlotProps-BFl85qxR.js";import"./Popover-J7K0b-xg.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-GCbVdyyR.js";import"./useTheme-BVZYpPN7.js";import"./utils-KwPREdjo.js";import"./TransitionGroupContext-DHwmb3MW.js";import"./useTimeout-DwwiMoar.js";import"./getReactElementRef-DgKOj6Ws.js";import"./mergeSlotProps-DKwjCwS7.js";import"./debounce-Be36O1Ab.js";import"./Modal-B7rq_Fpd.js";import"./useEventCallback-DQQJtGv7.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-C01_D4po.js";import"./Fade-jlgom09a.js";import"./Paper-DHzHN04T.js";import"./List-D27I8x02.js";import"./utils-DoM3o7-Q.js";import"./useControlled-B2Pmr-dA.js";import"./createSvgIcon-D8Guzyzh.js";import"./OutlinedInput-BjGP-Xra.js";import"./FormHelperText-BeW9yLYe.js";import"./FormControlLabel-N8zOGGAi.js";import"./Typography-D2aM746T.js";import"./Switch-6YNoFV6t.js";import"./SwitchBase-BzftUbGZ.js";import"./ButtonBase-Bw7kG6CK.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-C3ztVVU7.js";import"./RadioGroup-Djq15siS.js";import"./FormGroup-CIUamxwX.js";import"./Stack-XJHtI-zf.js";import"./styled-WYZz314j.js";import"./Box-Cta2HApz.js";import"./Divider-DmuAAuDs.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-EZETHD_G.js";import"./FormControl-BFx8c1QM.js";import"./isMuiElement-D2ZM5MvW.js";import"./Grid-VARx5U3o.js";import"./IconButton-C1tab3Jl.js";import"./CircularProgress-Criw4W4c.js";import"./Tooltip-DKN2D2rF.js";import"./Button-BJZMwRMs.js";import"./Container-BY1_CIf8.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    showCharacterCount: true
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledTextFieldProps) => {
    const methods = useForm({
      values: {
        [args.name]: ''
      }
    });
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledTextField {...args} />
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledTextField',
    helperText: 'This is some helper text',
    placeholder: 'Name',
    required: true,
    rules: {
      required: 'This field is required.',
      maxLength: {
        value: 10,
        message: 'Too long'
      }
    },
    label: 'TextField Label',
    displayOverflowMaxLength: true,
    showCharacterCount: true
  }
}`,...i.parameters?.docs?.source}}};const De=["_ControlledTextField","_ControlledTextFieldDisplayOverflow"];export{o as _ControlledTextField,i as _ControlledTextFieldDisplayOverflow,De as __namedExportsOrder,ze as default};
