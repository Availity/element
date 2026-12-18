import{j as e}from"./iframe-DPIDBWck.js";import{C as a}from"./TextField-D5Nrp4Sp.js";import{B as s}from"./index-CNxBg9jV.js";import{P as l}from"./index-2fdj7Jec.js";import{T as d}from"./index-CxnRf0hl.js";import{G as n}from"./index-CpPYvARE.js";import{T as c,a as h}from"./Types-KT_38BI3.js";import{u as p,F as u}from"./index.esm-r3b3wRZM.js";import"./preload-helper-PPVm8Dsz.js";import"./index-66qPdI1K.js";import"./index-CdpkDYk8.js";import"./index-MVgG_W0q.js";import"./index-DTOgLFp5.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Ba4eDOO_.js";import"./memoTheme-DBsPLnub.js";import"./styled-CdpRYkrV.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-h3SNShN9.js";import"./formControlState-Dq1zat_P.js";import"./useFormControl-CTm-DLMZ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./Select-BLJa4uF-.js";import"./SelectFocusSourceContext-CkEzQQuS.js";import"./useSlot-BZY-O9bF.js";import"./mergeSlotProps-ClqQSdZP.js";import"./useForkRef-CjOgD4uQ.js";import"./useSlotProps-BxoN6Ngi.js";import"./Popover-BMqsxUWf.js";import"./ownerDocument-DW-IO8s5.js";import"./getActiveElement-CvEHRBc8.js";import"./Portal-BnIuM8fI.js";import"./useTheme-BOBtT2jy.js";import"./utils-BfQMhbrI.js";import"./TransitionGroupContext-sGITzTat.js";import"./useTimeout-Ce_hDtSe.js";import"./getReactElementRef-Bu5ztPH_.js";import"./mergeSlotProps-D3ysGMzd.js";import"./debounce-Be36O1Ab.js";import"./Modal-BLm5jJSA.js";import"./useEventCallback-Cvcn2nIi.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-d2KdaIXW.js";import"./Fade-DSnDEZAS.js";import"./Paper-DItThqQR.js";import"./List-BkbC1Jtw.js";import"./utils-DoM3o7-Q.js";import"./useControlled-bGz3rx1x.js";import"./createSvgIcon-DmMIJ1cz.js";import"./OutlinedInput-Dhw18OvR.js";import"./FormHelperText-QQ30NCrd.js";import"./FormControlLabel-7-GNWYbP.js";import"./Typography-Cf-IzA9C.js";import"./Switch-Hx6cVbaz.js";import"./SwitchBase-Dg3Sp_XB.js";import"./ButtonBase-CNUxOkgm.js";import"./isFocusVisible-B8k4qzLc.js";import"./Radio-EOTy38PV.js";import"./RadioGroup-BYYGdiel.js";import"./FormGroup-DVjPfqDb.js";import"./Stack-CGeqqk3E.js";import"./styled-CFcWM8GC.js";import"./Box-C-laOXss.js";import"./Divider-DLJKMQ6T.js";import"./dividerClasses-qU9lkgJy.js";import"./TextField-Db_hWieI.js";import"./FormControl-Fh7JzbpJ.js";import"./isMuiElement-DmQ9ksBX.js";import"./Grid-H3BbQIAa.js";import"./IconButton-Cb32zzHX.js";import"./CircularProgress-BUxW8qxJ.js";import"./Tooltip-DJPXIvPn.js";import"./Button-C0W4qkW3.js";import"./Container-CKDHRnu-.js";const ze={title:"Form Components/Controlled Form/ControlledTextField",component:a,tags:["autodocs"],argTypes:{...h,...c,helperText:{type:"string",table:{category:"Input Props"}}}},o={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",showCharacterCount:!0}},i={render:t=>{const r=p({values:{[t.name]:""}});return e.jsx(u,{...r,children:e.jsxs("form",{onSubmit:r.handleSubmit(m=>m),children:[e.jsx(a,{...t}),e.jsxs(n,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[e.jsx(s,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),e.jsx(s,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?e.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[e.jsx(d,{variant:"h2",children:"Submitted Values"}),e.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledTextField",helperText:"This is some helper text",placeholder:"Name",required:!0,rules:{required:"This field is required.",maxLength:{value:10,message:"Too long"}},label:"TextField Label",displayOverflowMaxLength:!0,showCharacterCount:!0}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
